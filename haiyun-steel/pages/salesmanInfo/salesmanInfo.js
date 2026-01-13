// salesmanInfo.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    changeReason: ''
  },

  onLoad() {
    console.log('业务员信息页面加载');
    // 获取用户信息
    this.getUserInfo();
  },
  
  onShow() {
    console.log('业务员信息页面显示');
    // 页面显示时刷新用户信息
    this.getUserInfo();
  },

  // 获取用户信息
  getUserInfo() {
    const userInfo = app.globalData.userInfo || {};
    this.setData({
      userInfo: userInfo || {}
    });
  },

  // 绑定替换原因输入
  bindReasonInput(e) {
    this.setData({
      changeReason: e.detail.value
    });
  },

  // 发送请求
  sendRequest() {
    const { changeReason } = this.data;
    
    if (!changeReason) {
      wx.showToast({
        title: '请输入替换原因',
        icon: 'none'
      });
      return;
    }
    
    // 显示成功提示
    wx.showToast({
      title: '请求已经发送',
      icon: 'success'
    });
    
    // 延迟返回上一页，让用户看到成功提示
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
});