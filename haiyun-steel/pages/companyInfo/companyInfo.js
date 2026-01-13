// companyInfo.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    companyInfo: {},
    showEditModal: false,
    editForm: {
      companyName: '',
      companyPhone: '',
      businessAddress: '',
      deliveryAddress: '',
      bank: '',
      bankAccount: '',
      taxNumber: ''
    }
  },

  onLoad() {
    // 获取用户信息
    this.getUserInfo();
    // 获取公司信息
    this.getCompanyInfo();
  },

  // 获取用户信息
  getUserInfo() {
    const userInfo = app.globalData.userInfo || {};
    this.setData({
      userInfo
    });
  },

  // 获取公司信息
  getCompanyInfo() {
    // 实际项目中应该从后端API获取
    const companyInfo = {};
    this.setData({
      companyInfo,
      editForm: {
        companyName: companyInfo.companyName || '',
        companyPhone: companyInfo.companyPhone || '',
        businessAddress: companyInfo.businessAddress || '',
        deliveryAddress: companyInfo.deliveryAddress || '',
        bank: companyInfo.bank || '',
        bankAccount: companyInfo.bankAccount || '',
        taxNumber: companyInfo.taxNumber || ''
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

  // 绑定公司名输入
  bindCompanyNameInput(e) {
    this.setData({
      'editForm.companyName': e.detail.value
    });
  },

  // 绑定公司电话输入
  bindCompanyPhoneInput(e) {
    this.setData({
      'editForm.companyPhone': e.detail.value
    });
  },

  // 绑定营业地址输入
  bindBusinessAddressInput(e) {
    this.setData({
      'editForm.businessAddress': e.detail.value
    });
  },

  // 绑定收货地址输入
  bindDeliveryAddressInput(e) {
    this.setData({
      'editForm.deliveryAddress': e.detail.value
    });
  },

  // 绑定开户银行输入
  bindBankInput(e) {
    this.setData({
      'editForm.bank': e.detail.value
    });
  },

  // 绑定银行账号输入
  bindBankAccountInput(e) {
    this.setData({
      'editForm.bankAccount': e.detail.value
    });
  },

  // 绑定税务登记号输入
  bindTaxNumberInput(e) {
    this.setData({
      'editForm.taxNumber': e.detail.value
    });
  },

  // 保存编辑
  saveEdit() {
    const { companyName, companyPhone, businessAddress, deliveryAddress, bank, bankAccount, taxNumber } = this.data.editForm;
    
    // 简单验证
    if (!companyName) {
      wx.showToast({
        title: '请输入公司名',
        icon: 'none'
      });
      return;
    }
    
    if (!bank) {
      wx.showToast({
        title: '请输入开户银行',
        icon: 'none'
      });
      return;
    }
    
    if (!bankAccount) {
      wx.showToast({
        title: '请输入银行账号',
        icon: 'none'
      });
      return;
    }
    
    if (!taxNumber) {
      wx.showToast({
        title: '请输入税务登记号',
        icon: 'none'
      });
      return;
    }
    
    // 更新公司信息
    const companyInfo = {
      companyName: companyName,
      companyPhone: companyPhone,
      businessAddress: businessAddress,
      deliveryAddress: deliveryAddress,
      bank: bank,
      bankAccount: bankAccount,
      taxNumber: taxNumber
    };
    
    // 实际项目中应该调用后端API更新公司信息
    // 这里只是模拟更新
    this.setData({
      companyInfo
    });
    
    // 隐藏弹窗
    this.hideEditModal();
    
    // 显示成功提示
    wx.showToast({
      title: '公司信息编辑成功',
      icon: 'success'
    });
  }
});