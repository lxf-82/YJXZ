const express = require('express');
const router = express.Router();
const { Invoice, Appointment } = require('../models');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const authenticateJWT = require('../middleware/auth');

// 确保上传目录存在
const uploadDir = path.join(__dirname, '../../uploads/invoices');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置multer存储
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// 配置文件上传
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['.pdf', '.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('只允许上传PDF、JPG、JPEG、PNG格式的文件'));
    }
  }
});

// 上传发票
router.post('/upload', authenticateJWT, upload.single('invoice'), async (req, res) => {
  try {
    const { appointment_id, appointment_type } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ message: '请选择要上传的文件' });
    }
    
    if (!appointment_id || !appointment_type) {
      // 删除已上传的文件
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: '缺少必要的参数' });
    }
    
    // 验证预约是否存在
    const appointment = await Appointment.findOne({
      where: {
        id: appointment_id
      }
    });
    
    if (!appointment) {
      // 删除已上传的文件
      fs.unlinkSync(file.path);
      return res.status(404).json({ message: '预约不存在' });
    }
    
    // 构建文件URL
    const fileUrl = `/uploads/invoices/${file.filename}`;
    
    // 创建发票记录
    const invoice = await Invoice.create({
      appointment_id: appointment_id,
      appointment_type: appointment_type,
      user_id: req.user.id,
      name: file.originalname,
      url: fileUrl,
      type: file.mimetype,
      size: file.size
    });
    
    res.status(201).json({ message: '发票上传成功', invoice });
  } catch (error) {
    console.error('发票上传失败:', error);
    res.status(500).json({ message: '发票上传失败', error: error.message });
  }
});

// 获取用户的发票列表
router.get('/', authenticateJWT, async (req, res) => {
  try {
    const invoices = await Invoice.findAll({
      where: {
        user_id: req.user.id
      },
      order: [['created_at', 'DESC']]
    });
    
    res.status(200).json({ invoices });
  } catch (error) {
    console.error('获取发票列表失败:', error);
    res.status(500).json({ message: '获取发票列表失败', error: error.message });
  }
});

// 获取特定预约的发票
router.get('/appointment/:id', authenticateJWT, async (req, res) => {
  try {
    const { id } = req.params;
    const invoices = await Invoice.findAll({
      where: {
        appointment_id: id
      }
    });
    
    res.status(200).json({ invoices });
  } catch (error) {
    console.error('获取预约发票失败:', error);
    res.status(500).json({ message: '获取预约发票失败', error: error.message });
  }
});

// 删除发票
router.delete('/:id', authenticateJWT, async (req, res) => {
  try {
    const { id } = req.params;
    const invoice = await Invoice.findOne({
      where: {
        id: id,
        user_id: req.user.id
      }
    });
    
    if (!invoice) {
      return res.status(404).json({ message: '发票不存在' });
    }
    
    // 删除文件
    const filePath = path.join(__dirname, '../../uploads/invoices', path.basename(invoice.url));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    // 删除记录
    await invoice.destroy();
    
    res.status(200).json({ message: '发票删除成功' });
  } catch (error) {
    console.error('删除发票失败:', error);
    res.status(500).json({ message: '删除发票失败', error: error.message });
  }
});

module.exports = router;
