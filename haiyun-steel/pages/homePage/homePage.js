// homePage.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    notices: [],

    orderStats: {
      pending: 0,
      processing: 0,
      completed: 0,
      cancelled: 0
    },
    showAllNotices: false
  },

  onLoad() {
    // 获取用户信息
    this.getUserInfo();
    // 获取订单统计数据
    this.getOrderStats();
  },

  onShow() {
    // 页面显示时刷新数据
    this.getUserInfo();
    this.getOrderStats();
  },

  // 获取用户信息
  getUserInfo() {
    // 从全局数据获取用户信息
    const userInfo = app.globalData.userInfo || {};
    this.setData({
      userInfo
    });
  },

  // 获取订单统计数据
  getOrderStats() {
    // 实际项目中应该调用后端API获取
    const orderStats = {
      pending: 0,
      processing: 0,
      completed: 0,
      cancelled: 0
    };

    this.setData({
      orderStats
    });
  },

  // 跳转到个人中心
  goToProfile() {
    wx.switchTab({
      url: '/pages/profile/profile'
    });
  },

  // 跳转到订单列表
  goToOrderList(e) {
    const status = e.currentTarget.dataset.status;
    console.log('查看订单状态:', status);
    
    // 跳转到订单管理页面
    wx.switchTab({
      url: '/pages/orderManagement/orderManagement'
    });
    
    // 实际项目中可以传递状态参数，在订单管理页面实现筛选
    // wx.switchTab({
    //   url: `/pages/orderManagement/orderManagement?status=${status}`
    // });
  },

  // 获取状态文本
  getStatusText(status) {
    const statusMap = {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成',
      cancelled: '已取消'
    };
    return statusMap[status] || '全部';
  },

  // 跳转到产品分类
  goToProductCategory() {
    wx.navigateTo({
      url: '/pages/productCategory/productCategory'
    });
  },
  
  // 切换显示所有通知
  toggleNotices() {
    this.setData({
      showAllNotices: !this.data.showAllNotices
    });
  }
});