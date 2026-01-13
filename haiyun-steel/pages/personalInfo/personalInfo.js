// personalInfo.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    showEditModal: false,
    editForm: {
      name: '',
      company: '',
      phone: '',
      email: ''
    }
  },

  onLoad() {
    console.log('个人信息页面加载');
    // 获取用户信息
    this.getUserInfo();
  },
  
  onShow() {
    console.log('个人信息页面显示');
    // 页面显示时刷新用户信息
    this.getUserInfo();
  },

  // 获取用户信息
  getUserInfo() {
    const userInfo = app.globalData.userInfo || {};
    this.setData({
      userInfo: userInfo || {},
      editForm: {
        name: (userInfo && userInfo.nickName) || '',
        company: (userInfo && userInfo.company) || '',
        phone: (userInfo && userInfo.phone) || '',
        email: (userInfo && userInfo.email) || ''
      }
    });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 显示编辑弹窗
  showEditModal() {
    this.setData({
      showEditModal: true
    });
  },

  // 隐藏编辑弹窗
  hideEditModal() {
    this.setData({
      showEditModal: false
    });
  },

  // 绑定姓名输入
  bindNameInput(e) {
    this.setData({
      'editForm.name': e.detail.value
    });
  },

  // 绑定公司输入
  bindCompanyInput(e) {
    this.setData({
      'editForm.company': e.detail.value
    });
  },

  // 绑定电话输入
  bindPhoneInput(e) {
    this.setData({
      'editForm.phone': e.detail.value
    });
  },

  // 绑定邮箱输入
  bindEmailInput(e) {
    this.setData({
      'editForm.email': e.detail.value
    });
  },

  // 保存编辑
  saveEdit() {
    const { name, company, phone, email } = this.data.editForm;
    
    // 简单验证
    if (!name) {
      wx.showToast({
        title: '请输入姓名',
        icon: 'none'
      });
      return;
    }
    
    // 更新用户信息
    const app = getApp();
    app.globalData.userInfo = {
      ...(app.globalData.userInfo || {}),
      nickName: name,
      company: company,
      phone: phone,
      email: email
    };
    
    // 更新页面数据
    this.getUserInfo();
    
    // 隐藏弹窗
    this.hideEditModal();
    
    // 显示成功提示
    wx.showToast({
      title: '个人信息编辑成功',
      icon: 'success'
    });
  }
});