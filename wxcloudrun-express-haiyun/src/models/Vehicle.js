const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const User = require('./User');

const Vehicle = sequelize.define('Vehicle', {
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
  plate_number: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  vehicle_type: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  vehicle_model: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  capacity: {
    type: DataTypes.FLOAT,
    allowNull: false,
    comment: '车辆载重（吨）'
  },
  // 行驶证有效期
  driving_license_expiry: {
    type: DataTypes.DATE,
    allowNull: true
  },
  // 证件图片
  id_card_image: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: '身份证图片URL'
  },
  driving_license_image: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: '行驶证图片URL'
  },
  driver_license_image: {
    type: DataTypes.STRING(255),
    allowNull: true,
    comment: '驾驶证图片URL'
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: 'active',
    allowNull: false
  }
}, {
  tableName: 'vehicles',
  timestamps: true
});

// 关联关系
User.hasMany(Vehicle, { foreignKey: 'user_id' });
Vehicle.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Vehicle;
