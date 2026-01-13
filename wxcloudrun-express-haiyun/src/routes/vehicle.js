const express = require('express');
const Vehicle = require('../models/Vehicle');
const authenticateJWT = require('../middleware/auth');

const router = express.Router();

// 添加车辆信息
router.post('/', authenticateJWT, async (req, res) => {
  try {
    const { plate_number, vehicle_type, vehicle_model, capacity } = req.body;
    const userId = req.user.id;

    // 检查车牌号是否已存在
    const existingVehicle = await Vehicle.findOne({ where: { plate_number } });
    if (existingVehicle) {
      return res.status(400).json({ message: '车牌号已存在' });
    }

    // 创建车辆
    const vehicle = await Vehicle.create({
      user_id: userId,
      plate_number,
      vehicle_type,
      vehicle_model,
      capacity
    });

    res.status(201).json({ message: '车辆添加成功', vehicle });
  } catch (error) {
    res.status(500).json({ message: '车辆添加失败', error: error.message });
  }
});

// 获取车辆列表
router.get('/', authenticateJWT, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    let vehicles;

    // 根据角色获取车辆列表
    if (userRole === 'admin') {
      vehicles = await Vehicle.findAll();
    } else {
      vehicles = await Vehicle.findAll({ where: { user_id: userId } });
    }

    res.status(200).json({ vehicles });
  } catch (error) {
    res.status(500).json({ message: '获取车辆列表失败', error: error.message });
  }
});

// 获取单个车辆信息
router.get('/:id', authenticateJWT, async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 查找车辆
    const vehicle = await Vehicle.findByPk(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: '车辆不存在' });
    }

    // 检查权限
    if (userRole !== 'admin' && vehicle.user_id !== userId) {
      return res.status(403).json({ message: '无权访问该车辆信息' });
    }

    res.status(200).json({ vehicle });
  } catch (error) {
    res.status(500).json({ message: '获取车辆信息失败', error: error.message });
  }
});

// 更新车辆信息
router.put('/:id', authenticateJWT, async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;
    const { plate_number, vehicle_type, vehicle_model, capacity, status } = req.body;

    // 查找车辆
    const vehicle = await Vehicle.findByPk(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: '车辆不存在' });
    }

    // 检查权限
    if (userRole !== 'admin' && vehicle.user_id !== userId) {
      return res.status(403).json({ message: '无权更新该车辆信息' });
    }

    // 如果更新车牌号，检查是否已存在
    if (plate_number && plate_number !== vehicle.plate_number) {
      const existingVehicle = await Vehicle.findOne({ where: { plate_number } });
      if (existingVehicle) {
        return res.status(400).json({ message: '车牌号已存在' });
      }
    }

    // 更新车辆信息
    await vehicle.update({
      plate_number: plate_number || vehicle.plate_number,
      vehicle_type: vehicle_type || vehicle.vehicle_type,
      vehicle_model: vehicle_model || vehicle.vehicle_model,
      capacity: capacity || vehicle.capacity,
      status: status || vehicle.status
    });

    res.status(200).json({ message: '车辆信息更新成功', vehicle });
  } catch (error) {
    res.status(500).json({ message: '车辆信息更新失败', error: error.message });
  }
});

// 删除车辆信息
router.delete('/:id', authenticateJWT, async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 查找车辆
    const vehicle = await Vehicle.findByPk(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: '车辆不存在' });
    }

    // 检查权限
    if (userRole !== 'admin' && vehicle.user_id !== userId) {
      return res.status(403).json({ message: '无权删除该车辆信息' });
    }

    // 删除车辆
    await vehicle.destroy();

    res.status(200).json({ message: '车辆信息删除成功' });
  } catch (error) {
    res.status(500).json({ message: '车辆信息删除失败', error: error.message });
  }
});

module.exports = router;
