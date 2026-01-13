const { sequelize } = require('../../config/db');

// 导入模型
const User = require('./User');
const Company = require('./Company');
const Salesman = require('./Salesman');
const Order = require('./Order');
const ProductCategory = require('./ProductCategory');
const Announcement = require('./Announcement');

// 设置关联关系
User.belongsTo(Company);
User.belongsTo(Salesman);
Company.hasMany(User);
Salesman.hasMany(User);
Order.belongsTo(User);
Order.belongsTo(Company);
Order.belongsTo(Salesman);
Order.belongsTo(ProductCategory);

// 同步数据库
async function syncDatabase() {
  try {
    await sequelize.sync({ force: false });
    console.log('数据库同步成功');
  } catch (error) {
    console.error('数据库同步失败:', error);
    process.exit(1);
  }
}

module.exports = {
  User,
  Company,
  Salesman,
  Order,
  ProductCategory,
  Announcement,
  sequelize,
  syncDatabase
};