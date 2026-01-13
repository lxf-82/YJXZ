const express = require('express');
const Appointment = require('../models/Appointment');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');
const authenticateJWT = require('../middleware/auth');

const router = express.Router();

// 创建预约
router.post('/', authenticateJWT, async (req, res) => {
  try {
    const {
      type,
      vehicle_id,
      appointment_date,
      appointment_time,
      cargo_name,
      cargo_quantity,
      cargo_unit,
      remark
    } = req.body;
    const userId = req.user.id;

    // 验证车辆是否属于当前用户
    const vehicle = await Vehicle.findByPk(vehicle_id);
    if (!vehicle || vehicle.user_id !== userId) {
      return res.status(400).json({ message: '无效的车辆信息' });
    }

    // 创建预约
    const appointment = await Appointment.create({
      user_id: userId,
      vehicle_id,
      type,
      appointment_date,
      appointment_time,
      cargo_name,
      cargo_quantity,
      cargo_unit,
      remark
    });

    res.status(201).json({ message: '预约创建成功', appointment });
  } catch (error) {
    res.status(500).json({ message: '预约创建失败', error: error.message });
  }
});

// 获取预约列表
router.get('/', authenticateJWT, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    const { type, status } = req.query;
    let whereClause = {};

    // 根据角色构建查询条件
    if (userRole === 'driver') {
      whereClause.user_id = userId;
    }

    // 添加类型过滤
    if (type) {
      whereClause.type = type;
    }

    // 添加状态过滤
    if (status) {
      whereClause.status = status;
    }

    // 获取预约列表，包含车辆信息和用户信息
    const appointments = await Appointment.findAll({
      where: whereClause,
      include: [
        { model: Vehicle, attributes: ['plate_number', 'vehicle_type', 'vehicle_model'] },
        { model: User, attributes: ['name', 'phone'] }
      ]
    });

    res.status(200).json({ appointments });
  } catch (error) {
    res.status(500).json({ message: '获取预约列表失败', error: error.message });
  }
});

// 获取单个预约详情
router.get('/:id', authenticateJWT, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 查找预约
    const appointment = await Appointment.findByPk(appointmentId, {
      include: [
        { model: Vehicle, attributes: ['plate_number', 'vehicle_type', 'vehicle_model'] },
        { model: User, attributes: ['name', 'phone'] }
      ]
    });

    if (!appointment) {
      return res.status(404).json({ message: '预约不存在' });
    }

    // 检查权限
    if (userRole === 'driver' && appointment.user_id !== userId) {
      return res.status(403).json({ message: '无权访问该预约' });
    }

    res.status(200).json({ appointment });
  } catch (error) {
    res.status(500).json({ message: '获取预约详情失败', error: error.message });
  }
});

// 更新预约状态（审核）
router.put('/:id/status', authenticateJWT, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const { status, reject_reason } = req.body;
    const userRole = req.user.role;

    // 只有管理员可以审核预约
    if (userRole !== 'admin') {
      return res.status(403).json({ message: '只有管理员可以审核预约' });
    }

    // 查找预约
    const appointment = await Appointment.findByPk(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: '预约不存在' });
    }

    // 更新状态
    await appointment.update({
      status,
      reject_reason: status === 'rejected' ? reject_reason : null
    });

    res.status(200).json({ message: '预约状态更新成功', appointment });
  } catch (error) {
    res.status(500).json({ message: '预约状态更新失败', error: error.message });
  }
});

// 更新审核阶段
router.put('/:id/approval-stage', authenticateJWT, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const { stage } = req.body;
    const userRole = req.user.role;

    // 只有管理员可以更新审核阶段
    if (userRole !== 'admin') {
      return res.status(403).json({ message: '只有管理员可以更新审核阶段' });
    }

    // 查找预约
    const appointment = await Appointment.findByPk(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: '预约不存在' });
    }

    // 定义有效的阶段转换
    // 允许所有阶段转换到pending（撤销流程）
    const validTransitions = {
      pending: ['first_review', 'rejected'],
      first_review: ['processing', 'rejected', 'pending'],
      processing: ['in_factory', 'rejected', 'pending'],
      in_factory: ['out_factory', 'rejected', 'pending'],
      out_factory: ['completed', 'rejected', 'pending'],
      completed: ['pending']
    };

    // 验证阶段转换是否有效
    if (!validTransitions[appointment.approval_stage]?.includes(stage)) {
      return res.status(400).json({ message: '无效的阶段转换' });
    }

    // 更新审核阶段
    await appointment.update({
      approval_stage: stage,
      status: stage === 'rejected' ? 'rejected' : (stage === 'completed' ? 'completed' : 'approved')
    });

    res.status(200).json({ message: '审核阶段更新成功', appointment });
  } catch (error) {
    res.status(500).json({ message: '审核阶段更新失败', error: error.message });
  }
});

// 取消预约
router.put('/:id/cancel', authenticateJWT, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 查找预约
    const appointment = await Appointment.findByPk(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: '预约不存在' });
    }

    // 检查权限
    if (userRole === 'driver' && appointment.user_id !== userId) {
      return res.status(403).json({ message: '无权取消该预约' });
    }

    // 只有待审核的预约可以取消
    if (appointment.status !== 'pending') {
      return res.status(400).json({ message: '只有待审核的预约可以取消' });
    }

    // 更新状态为已取消
    await appointment.update({ status: 'cancelled' });

    res.status(200).json({ message: '预约已取消', appointment });
  } catch (error) {
    res.status(500).json({ message: '取消预约失败', error: error.message });
  }
});

// 完成预约
router.put('/:id/complete', authenticateJWT, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const userRole = req.user.role;

    // 只有管理员可以完成预约
    if (userRole !== 'admin') {
      return res.status(403).json({ message: '只有管理员可以完成预约' });
    }

    // 查找预约
    const appointment = await Appointment.findByPk(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: '预约不存在' });
    }

    // 只有已批准的预约可以完成
    if (appointment.status !== 'approved') {
      return res.status(400).json({ message: '只有已批准的预约可以完成' });
    }

    // 更新状态为已完成
    await appointment.update({ status: 'completed' });

    res.status(200).json({ message: '预约已完成', appointment });
  } catch (error) {
    res.status(500).json({ message: '完成预约失败', error: error.message });
  }
});

// 获取统计数据
router.get('/statistics', authenticateJWT, async (req, res) => {
  try {
    // 检查用户是否为管理员
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: '无权限访问' });
    }

    const { days = 365 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // 统计未完成流程的预约总数
    const pendingLoadingAppointments = await Appointment.count({
      where: {
        type: 'loading',
        status: { [require('sequelize').Op.ne]: 'completed' }
      }
    });

    const pendingUnloadingAppointments = await Appointment.count({
      where: {
        type: 'unloading',
        status: { [require('sequelize').Op.ne]: 'completed' }
      }
    });

    // 统计已入厂车辆数
    const enteredLoadingVehicles = await Appointment.count({
      where: {
        type: 'loading',
        approval_stage: 'in_factory'
      }
    });

    const enteredUnloadingVehicles = await Appointment.count({
      where: {
        type: 'unloading',
        approval_stage: 'in_factory'
      }
    });

    // 统计黑名单中尚未解禁的数量
    const activeBlacklistCount = await Vehicle.count({
      where: {
        is_blacklisted: true
      }
    });

    // 生成最近N天的预约数据
    const dailyAppointments = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const loadingCount = await Appointment.count({
        where: {
          type: 'loading',
          appointment_date: dateStr
        }
      });

      const unloadingCount = await Appointment.count({
        where: {
          type: 'unloading',
          appointment_date: dateStr
        }
      });

      dailyAppointments.push({
        date: dateStr,
        loading: loadingCount,
        unloading: unloadingCount
      });
    }

    // 统计预约数量最多的前五名车牌
    const topVehicles = await Appointment.findAll({
      attributes: [
        'vehicle_id',
        [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
      ],
      include: [
        {
          model: Vehicle,
          attributes: ['plate_number']
        }
      ],
      where: {
        createdAt: {
          [require('sequelize').Op.gte]: startDate
        }
      },
      group: ['vehicle_id'],
      order: [[require('sequelize').fn('COUNT', require('sequelize').col('id')), 'DESC']],
      limit: 5
    });

    const formattedTopVehicles = topVehicles.map(item => ({
      plateNumber: item.Vehicle?.plate_number || '未知',
      count: parseInt(item.count)
    }));

    res.status(200).json({
      pendingLoadingAppointments,
      pendingUnloadingAppointments,
      enteredLoadingVehicles,
      enteredUnloadingVehicles,
      activeBlacklistCount,
      dailyAppointments,
      topVehicles: formattedTopVehicles
    });
  } catch (error) {
    res.status(500).json({ message: '获取统计数据失败', error: error.message });
  }
});

module.exports = router;
