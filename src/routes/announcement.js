const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const authMiddleware = require('../middleware/auth');

// 获取公告列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { isActive, page = 1, limit = 10 } = req.query;
    
    // 构建查询条件
    const query = {};
    if (isActive !== undefined) query.isActive = isActive === 'true';
    
    // 计算跳过的记录数
    const skip = (page - 1) * limit;
    
    // 查询公告
    const announcements = await Announcement.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 })
      .exec();
    
    // 获取总记录数
    const total = await Announcement.countDocuments(query).exec();
    
    res.json({
      announcements,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('获取公告列表失败:', error);
    res.status(500).json({ message: '获取公告列表失败' });
  }
});

// 添加公告
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, isActive = true } = req.body;
    
    // 验证参数
    if (!title || !content) {
      return res.status(400).json({ message: '公告标题和内容为必填项' });
    }
    
    // 创建公告
    const announcement = new Announcement({
      title,
      content,
      isActive
    });
    
    await announcement.save();
    res.json(announcement);
  } catch (error) {
    console.error('添加公告失败:', error);
    res.status(500).json({ message: '添加公告失败' });
  }
});

// 更新公告
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content, isActive } = req.body;
    
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: '公告不存在' });
    }
    
    // 更新公告信息
    if (title) announcement.title = title;
    if (content) announcement.content = content;
    if (isActive !== undefined) announcement.isActive = isActive === 'true';
    
    await announcement.save();
    res.json(announcement);
  } catch (error) {
    console.error('更新公告失败:', error);
    res.status(500).json({ message: '更新公告失败' });
  }
});

// 删除公告
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: '公告不存在' });
    }
    
    await announcement.remove();
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除公告失败:', error);
    res.status(500).json({ message: '删除公告失败' });
  }
});

module.exports = router;