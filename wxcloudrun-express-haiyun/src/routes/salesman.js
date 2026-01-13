const express = require('express');
const router = express.Router();
const Salesman = require('../models/Salesman');
const { Sequelize } = require('sequelize');
const authMiddleware = require('../middleware/auth');

// 获取业务员列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    // 构建查询条件
    const where = {};
    if (status) where.status = status;
    
    // 计算跳过的记录数
    const offset = (page - 1) * limit;
    
    // 查询业务员
    const { count, rows: salesmen } = await Salesman.findAndCountAll({
      where,
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      salesmen,
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('获取业务员列表失败:', error);
    res.status(500).json({ message: '获取业务员列表失败' });
  }
});

// 添加业务员
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, phone, email, wechat, status = 'active' } = req.body;
    
    // 验证参数
    if (!name || !phone) {
      return res.status(400).json({ message: '业务员姓名和手机号为必填项' });
    }
    
    // 检查手机号是否已存在
    const existingSalesman = await Salesman.findOne({
      where: { phone }
    });
    if (existingSalesman) {
      return res.status(400).json({ message: '该手机号已被使用' });
    }
    
    // 创建业务员
    const salesman = await Salesman.create({
      name,
      phone,
      email,
      wechat,
      status
    });
    
    res.json(salesman);
  } catch (error) {
    console.error('添加业务员失败:', error);
    res.status(500).json({ message: '添加业务员失败' });
  }
});

// 更新业务员
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, phone, email, wechat, status } = req.body;
    
    const salesman = await Salesman.findByPk(req.params.id);
    if (!salesman) {
      return res.status(404).json({ message: '业务员不存在' });
    }
    
    // 检查手机号是否已被其他业务员使用
    if (phone && phone !== salesman.phone) {
      const existingSalesman = await Salesman.findOne({
        where: { 
          phone, 
          id: { [Sequelize.Op.ne]: req.params.id } 
        }
      });
      if (existingSalesman) {
        return res.status(400).json({ message: '该手机号已被使用' });
      }
    }
    
    // 更新业务员信息
    await salesman.update({
      name: name || salesman.name,
      phone: phone || salesman.phone,
      email: email || salesman.email,
      wechat: wechat || salesman.wechat,
      status: status || salesman.status
    });
    
    res.json(salesman);
  } catch (error) {
    console.error('更新业务员失败:', error);
    res.status(500).json({ message: '更新业务员失败' });
  }
});

// 切换业务员状态
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const salesman = await Salesman.findByPk(req.params.id);
    if (!salesman) {
      return res.status(404).json({ message: '业务员不存在' });
    }
    
    // 更新状态
    await salesman.update({ status });
    
    res.json(salesman);
  } catch (error) {
    console.error('更新业务员状态失败:', error);
    res.status(500).json({ message: '更新业务员状态失败' });
  }
});

module.exports = router;