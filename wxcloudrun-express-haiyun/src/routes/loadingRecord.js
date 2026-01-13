const express = require('express');
const { LoadingRecord, Appointment, Vehicle } = require('../models');
const authenticateJWT = require('../middleware/auth');

const router = express.Router();

// 创建装卸货记录
router.post('/', authenticateJWT, async (req, res) => {
  try {
    const {
      appointment_id,
      actual_arrival_time,
      actual_start_time,
      actual_end_time,
      operator,
      notes
    } = req.body;
    const userRole = req.user.role;

    // 只有管理员可以创建装卸货记录
    if (userRole !== 'admin') {
      return res.status(403).json({ message: '只有管理员可以创建装卸货记录' });
    }

    // 验证预约是否存在且已批准
    const appointment = await Appointment.findByPk(appointment_id);
    if (!appointment || appointment.status !== 'approved') {
      return res.status(400).json({ message: '无效的预约信息' });
    }

    // 创建装卸货记录
    const loadingRecord = await LoadingRecord.create({
      appointment_id,
      actual_arrival_time,
      actual_start_time,
      actual_end_time,
      operator,
      notes
    });

    // 更新预约状态为已完成
    await appointment.update({ status: 'completed' });

    res.status(201).json({ message: '装卸货记录创建成功', loadingRecord });
  } catch (error) {
    res.status(500).json({ message: '装卸货记录创建失败', error: error.message });
  }
});

// 获取装卸货记录列表
router.get('/', authenticateJWT, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    let whereClause = {};

    // 获取装卸货记录，包含预约和车辆信息
    const loadingRecords = await LoadingRecord.findAll({
      include: [
        {
          model: Appointment,
          include: [
            {
              model: Vehicle,
              attributes: ['plate_number', 'vehicle_type', 'vehicle_model']
            }
          ],
          where: userRole === 'driver' ? { user_id: userId } : {}
        }
      ]
    });

    res.status(200).json({ loadingRecords });
  } catch (error) {
    res.status(500).json({ message: '获取装卸货记录列表失败', error: error.message });
  }
});

// 获取单个装卸货记录详情
router.get('/:id', authenticateJWT, async (req, res) => {
  try {
    const recordId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 查找记录
    const loadingRecord = await LoadingRecord.findByPk(recordId, {
      include: [
        {
          model: Appointment,
          include: [
            {
              model: Vehicle,
              attributes: ['plate_number', 'vehicle_type', 'vehicle_model']
            }
          ]
        }
      ]
    });

    if (!loadingRecord) {
      return res.status(404).json({ message: '装卸货记录不存在' });
    }

    // 检查权限
    if (userRole === 'driver' && loadingRecord.Appointment.user_id !== userId) {
      return res.status(403).json({ message: '无权访问该记录' });
    }

    res.status(200).json({ loadingRecord });
  } catch (error) {
    res.status(500).json({ message: '获取装卸货记录详情失败', error: error.message });
  }
});

// 更新装卸货记录
router.put('/:id', authenticateJWT, async (req, res) => {
  try {
    const recordId = req.params.id;
    const {
      actual_arrival_time,
      actual_start_time,
      actual_end_time,
      operator,
      notes
    } = req.body;
    const userRole = req.user.role;

    // 只有管理员可以更新装卸货记录
    if (userRole !== 'admin') {
      return res.status(403).json({ message: '只有管理员可以更新装卸货记录' });
    }

    // 查找记录
    const loadingRecord = await LoadingRecord.findByPk(recordId);
    if (!loadingRecord) {
      return res.status(404).json({ message: '装卸货记录不存在' });
    }

    // 更新记录
    await loadingRecord.update({
      actual_arrival_time: actual_arrival_time || loadingRecord.actual_arrival_time,
      actual_start_time: actual_start_time || loadingRecord.actual_start_time,
      actual_end_time: actual_end_time || loadingRecord.actual_end_time,
      operator: operator || loadingRecord.operator,
      notes: notes || loadingRecord.notes
    });

    res.status(200).json({ message: '装卸货记录更新成功', loadingRecord });
  } catch (error) {
    res.status(500).json({ message: '装卸货记录更新失败', error: error.message });
  }
});

module.exports = router;
