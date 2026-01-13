// orderInfo.js
Page({
  data: {
    categoryId: '',
    categoryName: '',
    subcategoryId: '',
    subcategoryName: '',
    supplier: '',
    // 订单详情
    thickness: '',
    width: '',
    grade: '',
    weight: '',
    deliveryLocation: ''
  },
  
  onLoad(options) {
    console.log('页面参数:', options);
    
    // 获取页面参数
    this.setData({
      categoryId: options.categoryId || '',
      categoryName: options.categoryName || '',
      subcategoryId: options.subcategoryId || '',
      subcategoryName: options.subcategoryName || '',
      supplier: options.supplier || ''
    });
    
    console.log('订单初始信息:', {
      categoryId: this.data.categoryId,
      categoryName: this.data.categoryName,
      subcategoryId: this.data.subcategoryId,
      subcategoryName: this.data.subcategoryName,
      supplier: this.data.supplier
    });
  },
  
  // 绑定厚度输入
  bindThicknessInput(e) {
    this.setData({ thickness: e.detail.value });
  },
  
  // 绑定宽度输入
  bindWidthInput(e) {
    this.setData({ width: e.detail.value });
  },
  
  // 绑定牌号输入
  bindGradeInput(e) {
    this.setData({ grade: e.detail.value });
  },
  
  // 绑定重量输入
  bindWeightInput(e) {
    this.setData({ weight: e.detail.value });
  },
  
  // 绑定交货地点输入
  bindDeliveryLocationInput(e) {
    this.setData({ deliveryLocation: e.detail.value });
  },
  
  // 提交订单
  submitOrder() {
    const { thickness, width, grade, weight, deliveryLocation } = this.data;
    
    // 简单验证
    if (!thickness || !width || !grade || !weight || !deliveryLocation) {
      wx.showToast({ title: '请填写完整订单信息', icon: 'none' });
      return;
    }
    
    // 构建订单数据
    const orderData = {
      categoryId: this.data.categoryId,
      categoryName: this.data.categoryName,
      subcategoryId: this.data.subcategoryId,
      subcategoryName: this.data.subcategoryName,
      supplier: this.data.supplier,
      thickness: this.data.thickness,
      width: this.data.width,
      grade: this.data.grade,
      weight: this.data.weight,
      deliveryLocation: this.data.deliveryLocation,
      orderTime: new Date().toLocaleString()
    };
    
    console.log('提交订单数据:', orderData);
    
    // 模拟订单提交
    wx.showLoading({ title: '正在提交订单...' });
    
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '订单提交成功', icon: 'success' });
      
      // 订单提交成功后跳转到订单管理页面
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/orderManagement/orderManagement'
        });
      }, 1500);
    }, 1500);
  }
});