// register.js
Page({
  data: {
    // 个人信息
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
    // 业务员信息
    salesmen: [],
    salesmanIndex: 0,
    // 公司信息
    companyName: '',
    creditCode: '',
    legalPerson: '',
    address: '',
    // 文件上传
    licenseUrl: '',
    invoiceUrl: '',
    // 自动填充状态
    autoFilled: false
  },
  
  onLoad() {
    // 隐藏底部导航栏
    wx.hideTabBar();
  },
  
  // 绑定姓名输入
  bindNameInput(e) {
    this.setData({ name: e.detail.value });
  },
  
  // 绑定手机号输入
  bindPhoneInput(e) {
    this.setData({ phone: e.detail.value });
  },
  
  // 绑定密码输入
  bindPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },
  
  // 绑定确认密码输入
  bindConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value });
  },
  
  // 绑定业务员选择
  bindSalesmanChange(e) {
    this.setData({ salesmanIndex: e.detail.value });
  },
  
  // 绑定公司名称输入
  bindCompanyNameInput(e) {
    this.setData({ companyName: e.detail.value });
  },
  
  // 绑定统一社会信用代码输入
  bindCreditCodeInput(e) {
    this.setData({ creditCode: e.detail.value });
  },
  
  // 绑定法定代表人输入
  bindLegalPersonInput(e) {
    this.setData({ legalPerson: e.detail.value });
  },
  
  // 绑定注册地址输入
  bindAddressInput(e) {
    this.setData({ address: e.detail.value });
  },
  
  // 上传营业执照
  uploadLicense() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        console.log('营业执照上传成功:', tempFilePaths[0]);
        this.setData({ licenseUrl: tempFilePaths[0] });
      },
      fail: (err) => {
        console.error('营业执照上传失败:', err);
        wx.showToast({ title: '上传失败', icon: 'none' });
      }
    });
  },
  
  // 上传增值税发票
  uploadInvoice() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        console.log('增值税发票上传成功:', tempFilePaths[0]);
        this.setData({ invoiceUrl: tempFilePaths[0] });
      },
      fail: (err) => {
        console.error('增值税发票上传失败:', err);
        wx.showToast({ title: '上传失败', icon: 'none' });
      }
    });
  },
  
  // 自动填充营业执照信息
  autoFillLicenseInfo() {
    // 模拟自动识别功能
    wx.showLoading({ title: '正在识别...' });
    
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        companyName: '海耘钢铁贸易有限公司',
        creditCode: '91310115MA1H9Y0Y0Y',
        legalPerson: '张三',
        address: '上海市浦东新区张江高科技园区',
        autoFilled: true
      });
      wx.showToast({ title: '信息已自动填充', icon: 'success' });
    }, 1000);
  },
  
  // 自动填充发票信息
  autoFillInvoiceInfo() {
    // 模拟自动识别功能
    wx.showLoading({ title: '正在识别...' });
    
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        companyName: '海耘钢铁贸易有限公司',
        address: '上海市浦东新区张江高科技园区',
        autoFilled: true
      });
      wx.showToast({ title: '信息已自动填充', icon: 'success' });
    }, 1000);
  },
  
  // 注册函数
  register() {
    const { name, phone, password, confirmPassword, companyName, creditCode, legalPerson, address, salesmanIndex, salesmen } = this.data;
    
    // 简单验证
    if (!name || !phone || !password || !confirmPassword || !companyName || !creditCode || !legalPerson || !address) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    
    // 验证密码是否一致
    if (password !== confirmPassword) {
      wx.showToast({ title: '两次输入的密码不一致', icon: 'none' });
      return;
    }
    
    // 获取选择的业务员
    const selectedSalesman = salesmen[salesmanIndex];
    
    // 模拟注册成功
    wx.showLoading({ title: '正在注册...' });
    
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '注册成功', icon: 'success' });
      
      // 注册成功后跳转到登录页面
      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/index/index'
        });
      }, 1000);
    }, 1500);
  }
});