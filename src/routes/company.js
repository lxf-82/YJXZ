const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const authMiddleware = require('../middleware/auth');

// 获取公司列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    // 构建查询条件
    const query = {};
    if (status) query.status = status;
    
    // 计算跳过的记录数
    const skip = (page - 1) * limit;
    
    // 查询公司
    const companies = await Company.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 })
      .exec();
    
    // 获取总记录数
    const total = await Company.countDocuments(query).exec();
    
    res.json({
      companies,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('获取公司列表失败:', error);
    res.status(500).json({ message: '获取公司列表失败' });
  }
});

// 获取公司详情
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).exec();
    if (!company) {
      return res.status(404).json({ message: '公司不存在' });
    }
    res.json(company);
  } catch (error) {
    console.error('获取公司详情失败:', error);
    res.status(500).json({ message: '获取公司详情失败' });
  }
});

// 更新公司信息
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const {
      name,
      creditCode,
      legalPerson,
      address,
      businessAddress,
      deliveryAddress,
      bankName,
      bankAccount,
      licenseUrl,
      invoiceUrl
    } = req.body;
    
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: '公司不存在' });
    }
    
    // 更新公司信息
    if (name) company.name = name;
    if (creditCode) company.creditCode = creditCode;
    if (legalPerson) company.legalPerson = legalPerson;
    if (address) company.address = address;
    if (businessAddress) company.businessAddress = businessAddress;
    if (deliveryAddress) company.deliveryAddress = deliveryAddress;
    if (bankName) company.bankName = bankName;
    if (bankAccount) company.bankAccount = bankAccount;
    if (licenseUrl) company.licenseUrl = licenseUrl;
    if (invoiceUrl) company.invoiceUrl = invoiceUrl;
    
    await company.save();
    res.json(company);
  } catch (error) {
    console.error('更新公司信息失败:', error);
    res.status(500).json({ message: '更新公司信息失败' });
  }
});

// 更新公司状态
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: '公司不存在' });
    }
    
    company.status = status;
    await company.save();
    res.json(company);
  } catch (error) {
    console.error('更新公司状态失败:', error);
    res.status(500).json({ message: '更新公司状态失败' });
  }
});

module.exports = router;