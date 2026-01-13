const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

// 获取订单列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, userId, page = 1, limit = 10 } = req.query;
    
    // 构建查询条件
    const query = {};
    if (status) query.status = status;
    if (userId) query.userId = userId;
    
    // 计算跳过的记录数
    const skip = (page - 1) * limit;
    
    // 查询订单
    const orders = await Order.find(query)
      .populate('userId', 'name phone')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 })
      .exec();
    
    // 获取总记录数
    const total = await Order.countDocuments(query).exec();
    
    res.json({
      orders,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('获取订单列表失败:', error);
    res.status(500).json({ message: '获取订单列表失败' });
  }
});

// 获取订单详情
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('userId', 'name phone')
      .exec();
    
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('获取订单详情失败:', error);
    res.status(500).json({ message: '获取订单详情失败' });
  }
});

// 更新订单
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { status, productName, specifications, quantity, unit, totalAmount, steelMill, deliveryAddress, notes } = req.body;
    
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    // 更新订单信息
    if (status) order.status = status;
    if (productName) order.productName = productName;
    if (specifications) order.specifications = specifications;
    if (quantity) order.quantity = quantity;
    if (unit) order.unit = unit;
    if (totalAmount) order.totalAmount = totalAmount;
    if (steelMill) order.steelMill = steelMill;
    if (deliveryAddress) order.deliveryAddress = deliveryAddress;
    if (notes) order.notes = notes;
    
    await order.save();
    
    // 返回更新后的订单信息
    const updatedOrder = await Order.findById(req.params.id)
      .populate('userId', 'name phone')
      .exec();
    
    res.json(updatedOrder);
  } catch (error) {
    console.error('更新订单失败:', error);
    res.status(500).json({ message: '更新订单失败' });
  }
});

// 删除订单
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    await order.remove();
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除订单失败:', error);
    res.status(500).json({ message: '删除订单失败' });
  }
});

// 导出订单
router.get('/export/excel', authMiddleware, async (req, res) => {
  try {
    // 这里可以实现导出Excel的功能
    // 暂时返回一个成功消息
    res.json({ message: '订单导出功能开发中' });
  } catch (error) {
    console.error('导出订单失败:', error);
    res.status(500).json({ message: '导出订单失败' });
  }
});

module.exports = router;