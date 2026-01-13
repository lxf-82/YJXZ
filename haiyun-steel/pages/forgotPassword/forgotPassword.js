// forgotPassword.js
Page({
  data: {
    phone: '',
    verifyCode: '',
    newPassword: '',
    confirmPassword: '',
    countdown: 0
  },

  onLoad() {
    // 隐藏底部导航栏
    wx.hideTabBar();
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 绑定手机号输入
  bindPhoneInput(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  // 绑定验证码输入
  bindVerifyCodeInput(e) {
    this.setData({
      verifyCode: e.detail.value
    });
  },

  // 绑定新密码输入
  bindNewPasswordInput(e) {
    this.setData({
      newPassword: e.detail.value
    });
  },

  // 绑定确认密码输入
  bindConfirmPasswordInput(e) {
    this.setData({
      confirmPassword: e.detail.value
    });
  },

  // 发送验证码
  sendVerifyCode() {
    const { phone } = this.data;
    
    // 验证手机号
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }
    
    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    });
    
    // 实际项目中应该调用后端API发送验证码
    console.log('发送验证码到:', phone);
    
    // 开始倒计时
    this.startCountdown();
  },

  // 开始倒计时
  startCountdown() {
    let countdown = 60;
    this.setData({ countdown });
    
    const timer = setInterval(() => {
      countdown--;
      this.setData({ countdown });
      
      if (countdown <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  },

  // 重置密码
  resetPassword() {
    const { phone, verifyCode, newPassword, confirmPassword } = this.data;
    
    // 验证表单
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!verifyCode) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      });
      return;
    }
    
    if (!newPassword) {
      wx.showToast({
        title: '请输入新密码',
        icon: 'none'
      });
      return;
    }
    
    if (newPassword.length < 6 || newPassword.length > 20) {
      wx.showToast({
        title: '密码长度应在6-20位之间',
        icon: 'none'
      });
      return;
    }
    
    if (newPassword !== confirmPassword) {
      wx.showToast({
        title: '两次输入的密码不一致',
        icon: 'none'
      });
      return;
    }
    
    // 模拟重置密码成功
    wx.showToast({
      title: '密码重置成功',
      icon: 'success'
    });
    
    // 实际项目中应该调用后端API重置密码
    console.log('重置密码:', { phone, newPassword });
    
    // 重置成功后跳转回登录页面
    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/index/index'
      });
    }, 1500);
  }
});