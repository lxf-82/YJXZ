// aboutUs.js
Page({
  data: {
    // 页面数据
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 拨打电话
  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: '021-52382355'
    });
  },

  // 打开官方网站
  openWebsite() {
    wx.navigateTo({
      url: '/pages/webview/webview?url=https://www.haiyunsteel.com'
    });
  }
});