// orderManagement.js
const app = getApp();

Page({
  data: {
    activeFilter: 'all', // 默认显示全部订单
    orders: [], // 订单列表
    allOrders: [] // 存储原始订单数据，用于筛选
  },

  onLoad() {
    // 获取订单列表
    this.getOrders();
  },

  onShow() {
    // 页面显示时刷新订单列表
    this.getOrders();
    
    // 检查是否有从其他页面传递过来的筛选参数
    const app = getApp();
    if (app.globalData.orderFilter) {
      this.setData({
        activeFilter: app.globalData.orderFilter
      });
      
      // 根据筛选条件过滤订单列表
      let filteredOrders = this.data.allOrders;
      if (app.globalData.orderFilter !== 'all') {
        filteredOrders = this.data.allOrders.filter(order => order.status === app.globalData.orderFilter);
      }
      
      this.setData({
        orders: filteredOrders
      });
      
      // 清空筛选参数，避免下次进入页面时重复应用
      app.globalData.orderFilter = null;
    }
  },

  // 获取订单列表
  getOrders() {
    // 实际项目中应该调用后端API获取
    const mockOrders = [];

    this.setData({
      orders: mockOrders,
      allOrders: mockOrders
    });
  },

  // 切换订单筛选
  switchFilter(e) {
    const filter = e.currentTarget.dataset.filter;
    this.setData({
      activeFilter: filter
    });
    
    // 根据筛选条件过滤订单列表
    let filteredOrders = this.data.allOrders;
    if (filter !== 'all') {
      filteredOrders = this.data.allOrders.filter(order => order.status === filter);
    }
    
    this.setData({
      orders: filteredOrders
    });
    
    // 实际项目中应该调用后端API，传入筛选条件
  },

  // 获取订单状态文本
  getStatusText(status) {
    const statusMap = {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成',
      cancelled: '已取消'
    };
    return statusMap[status] || '未知状态';
  },

  // 取消订单
  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.orderId;
    wx.showModal({
      title: '取消订单',
      content: `确定要取消订单 ${orderId} 吗？`,
      success: (res) => {
        if (res.confirm) {
          // 实际项目中应该调用后端API取消订单
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          });
          // 刷新订单列表
          this.getOrders();
        }
      }
    });
  },


  // 查看订单详情
  viewDetails(e) {
    const orderId = e.currentTarget.dataset.orderId;
    wx.showToast({
      title: `查看订单 ${orderId} 详情功能开发中`,
      icon: 'none'
    });
    // 实际项目中应该跳转到订单详情页面
    // wx.navigateTo({
    //   url: `/pages/orderDetail/orderDetail?orderId=${orderId}`
    // });
  },

  // 删除订单
  deleteOrder(e) {
    const orderId = e.currentTarget.dataset.orderId;
    wx.showModal({
      title: '删除订单',
      content: `确定要删除订单 ${orderId} 吗？`,
      success: (res) => {
        if (res.confirm) {
          // 实际项目中应该调用后端API删除订单
          wx.showToast({
            title: '订单已删除',
            icon: 'success'
          });
          // 刷新订单列表
          this.getOrders();
        }
      }
    });
  },

  // 跳转到产品分类页面
  goToProductCategory() {
    console.log('跳转到产品分类页面');
    wx.navigateTo({
      url: '/pages/productCategory/productCategory'
    });
  }
});