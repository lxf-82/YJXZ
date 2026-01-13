const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const Appointment = require('./Appointment');

const LoadingRecord = sequelize.define('LoadingRecord', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  appointment_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Appointment,
      key: 'id'
    }
  },
  actual_arrival_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  actual_start_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  actual_end_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  operator: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'loading_records',
  timestamps: true
});

// 关联关系
Appointment.hasOne(LoadingRecord, { foreignKey: 'appointment_id' });
LoadingRecord.belongsTo(Appointment, { foreignKey: 'appointment_id' });

module.exports = LoadingRecord;
