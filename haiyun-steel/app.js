// app.js
App({
  onLaunch() {
    // 小程序启动时执行
    console.log('小程序启动');
  },
  globalData: {
    userInfo: null,
    // 产品分类数据
    categories: [],
    // 钢厂数据
    steelMills: {}
  }
});