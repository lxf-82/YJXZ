const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// 获取订单统计
router.get('/orders', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // 构建查询条件
    const query = {};
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    // 获取订单总数
    const totalOrders = await Order.countDocuments(query).exec();
    
    // 获取订单总金额
    const totalAmountResult = await Order.aggregate([
      { $match: query },
      { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }
    ]).exec();
    const totalAmount = totalAmountResult.length > 0 ? totalAmountResult[0].totalAmount : 0;
    
    // 获取各状态订单数量
    const statusStats = await Order.aggregate([
      { $match: query },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]).exec();
    
    // 格式化状态统计数据
    const statusMap = {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成',
      cancelled: '已取消'
    };
    const formattedStatusStats = statusStats.map(item => ({
      status: item._id,
      statusText: statusMap[item._id] || item._id,
      count: item.count
    }));
    
    res.json({
      totalOrders,
      totalAmount,
      statusStats: formattedStatusStats
    });
  } catch (error) {
    console.error('获取订单统计失败:', error);
    res.status(500).json({ message: '获取订单统计失败' });
  }
});

// 获取销售分析
router.get('/sales', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // 构建查询条件
    const query = {};
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    // 获取月度销售数据
    const monthlySales = await Order.aggregate([
      { $match: query },
      { 
        $project: {
          month: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          amount: '$totalAmount'
        }
      },
      { 
        $group: {
          _id: '$month',
          totalAmount: { $sum: '$amount' },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]).exec();
    
    // 获取产品分类销售数据
    const categorySales = await Order.aggregate([
      { $match: query },
      { 
        $group: {
          _id: '$productName',
          totalAmount: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 10 }
    ]).exec();
    
    res.json({
      monthlySales,
      categorySales
    });
  } catch (error) {
    console.error('获取销售分析失败:', error);
    res.status(500).json({ message: '获取销售分析失败' });
  }
});

// 获取用户分析
router.get('/users', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // 构建查询条件
    const query = {};
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    // 获取用户总数
    const totalUsers = await User.countDocuments({ role: 'user' }).exec();
    
    // 获取活跃用户数（30天内有登录记录的用户）
    const activeUsers = await User.countDocuments({ 
      role: 'user',
      status: 'active'
    }).exec();
    
    // 获取月度注册用户数
    const monthlyRegistrations = await User.aggregate([
      { $match: { ...query, role: 'user' } },
      { 
        $project: {
          month: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }
        }
      },
      { 
        $group: {
          _id: '$month',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]).exec();
    
    res.json({
      totalUsers,
      activeUsers,
      monthlyRegistrations
    });
  } catch (error) {
    console.error('获取用户分析失败:', error);
    res.status(500).json({ message: '获取用户分析失败' });
  }
});

module.exports = router;