const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// 获取用户列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const users = await User.find().populate('companyId salesmanId').exec();
    res.json(users);
  } catch (error) {
    console.error('获取用户列表失败:', error);
    res.status(500).json({ message: '获取用户列表失败' });
  }
});

// 获取用户详情
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('companyId salesmanId').exec();
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    res.json(user);
  } catch (error) {
    console.error('获取用户详情失败:', error);
    res.status(500).json({ message: '获取用户详情失败' });
  }
});

// 更新用户信息
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, phone, companyId, salesmanId } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 更新用户信息
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (companyId) user.companyId = companyId;
    if (salesmanId) user.salesmanId = salesmanId;
    
    await user.save();
    
    // 返回更新后的用户信息
    const updatedUser = await User.findById(req.params.id).populate('companyId salesmanId').exec();
    res.json(updatedUser);
  } catch (error) {
    console.error('更新用户信息失败:', error);
    res.status(500).json({ message: '更新用户信息失败' });
  }
});

// 删除用户
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 不能删除管理员用户
    if (user.role === 'admin') {
      return res.status(400).json({ message: '不能删除管理员用户' });
    }
    
    await user.remove();
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除用户失败:', error);
    res.status(500).json({ message: '删除用户失败' });
  }
});

// 更新用户状态
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 不能禁用管理员用户
    if (user.role === 'admin' && status === 'disabled') {
      return res.status(400).json({ message: '不能禁用管理员用户' });
    }
    
    user.status = status;
    await user.save();
    
    res.json(user);
  } catch (error) {
    console.error('更新用户状态失败:', error);
    res.status(500).json({ message: '更新用户状态失败' });
  }
});

module.exports = router;