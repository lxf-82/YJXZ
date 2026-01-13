const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 管理员登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 查找用户
    const user = await User.findOne({
      where: {
        phone: username,
        role: 'admin'
      }
    });
    if (!user) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    // 检查状态
    if (user.status !== 'active') {
      return res.status(401).json({ message: '账号已被禁用' });
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    // 生成token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // 返回用户信息和token
    res.json({
      token,
      user: {
        _id: user.id,
        name: user.name,
        phone: user.phone,
        role: user.role,
        status: user.status
      }
    });
  } catch (error) {
    console.error('登录失败:', error);
    res.status(500).json({ message: '登录失败' });
  }
});

// 刷新token
router.post('/refresh', async (req, res) => {
  try {
    const { token } = req.body;

    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 查找用户
    const user = await User.findByPk(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: '用户不存在' });
    }

    // 检查状态
    if (user.status !== 'active') {
      return res.status(401).json({ message: '账号已被禁用' });
    }

    // 生成新token
    const newToken = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({ token: newToken });
  } catch (error) {
    console.error('刷新token失败:', error);
    res.status(401).json({ message: '无效的token' });
  }
});

// 退出登录
router.post('/logout', (req, res) => {
  // 前端清除token即可
  res.json({ message: '退出成功' });
});

module.exports = router;