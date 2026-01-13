// index.js
Page({
  data: {
    name: "",
    password: ""
  },
  
  onLoad() {
    // 隐藏底部导航栏
    wx.hideTabBar();
  },
  
  bindNameInput(e) {
    this.setData({ name: e.detail.value });
  },
  
  bindPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },
  
  login() {
    const { name, password } = this.data;
    
    // 简单验证
    if (!name || !password) {
      wx.showToast({
        title: "请输入姓名和密码",
        icon: "none"
      });
      return;
    }
    
    // 模拟登录成功
    wx.showToast({
      title: "登录成功",
      icon: "success"
    });
    
    // 设置用户信息到全局变量
    const app = getApp();
    app.globalData.userInfo = {
      nickName: name,
      company: "上海海耘钢铁有限公司"
    };
    
    // 登录成功后跳转到综合首页
    setTimeout(() => {
      wx.switchTab({
        url: "/pages/homePage/homePage"
      });
    }, 1500);
  },
  
  // 忘记密码
  forgotPassword() {
    // 跳转到忘记密码页面
    wx.navigateTo({
      url: '/pages/forgotPassword/forgotPassword'
    });
  }
});