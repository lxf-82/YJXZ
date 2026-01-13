const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const User = require('./User');
const Vehicle = require('./Vehicle');

const Appointment = sequelize.define('Appointment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  vehicle_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Vehicle,
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM('loading', 'unloading'),
    allowNull: false,
    comment: 'loading: 提货, unloading: 卸货'
  },
  appointment_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  appointment_time: {
    type: DataTypes.TIME,
    allowNull: false
  },
  cargo_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  cargo_quantity: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  cargo_unit: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'completed', 'cancelled'),
    defaultValue: 'pending',
    allowNull: false
  },
  approval_stage: {
    type: DataTypes.ENUM('pending', 'first_review', 'processing', 'in_factory', 'out_factory', 'completed'),
    defaultValue: 'pending',
    allowNull: false,
    comment: 'pending: 待审核, first_review: 初审通过, processing: 办单完成, in_factory: 入厂, out_factory: 出厂, completed: 已完成'
  },
  remark: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reject_reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  loaded_weight: {
    type: DataTypes.FLOAT,
    allowNull: true,
    comment: '入厂前已装载重量（吨）'
  }
}, {
  tableName: 'appointments',
  timestamps: true
});

// 关联关系
User.hasMany(Appointment, { foreignKey: 'user_id' });
Appointment.belongsTo(User, { foreignKey: 'user_id' });

Vehicle.hasMany(Appointment, { foreignKey: 'vehicle_id' });
Appointment.belongsTo(Vehicle, { foreignKey: 'vehicle_id' });

module.exports = Appointment;
