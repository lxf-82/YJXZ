// productDetail.js
const app = getApp();

Page({
  data: {
    categoryId: '',
    categoryName: '',
    subcategoryId: '',
    subcategoryName: '',
    suppliers: [],
    supplierIndex: 0,
    selectedSupplier: ''
  },
  
  onLoad(options) {
    console.log('页面参数:', options);
    
    // 获取页面参数
    this.setData({
      categoryId: options.categoryId || '',
      categoryName: options.categoryName || '',
      subcategoryId: options.subcategoryId || '',
      subcategoryName: options.subcategoryName || ''
    });
    
    console.log('产品信息:', {
      categoryId: this.data.categoryId,
      categoryName: this.data.categoryName,
      subcategoryId: this.data.subcategoryId,
      subcategoryName: this.data.subcategoryName
    });
    
    // 设置供应商列表
    this.setSteelMills();
  },
  
  // 设置钢厂列表
  setSteelMills() {
    const subcategoryName = this.data.subcategoryName;
    console.log('获取钢厂列表 for subcategoryName:', subcategoryName);
    
    // 定义钢厂名称映射
    const steelMillNameMap = {
      '烨辉（中国）': '烨辉（中国）科技材料有限公司',
      '重钢': '重庆钢铁股份有限公司',
      '首钢': '北京首钢股份有限公司',
      '马钢': '马鞍山钢铁股份有限公司'
    };
    
    // 定义子分类对应的钢厂列表映射
    const subcategorySteelMillMap = {
      '热浸镀铝锌': ['烨辉（中国）'],
      '热浸镀锌': ['烨辉（中国）', '马钢'],
      '热浸镀锌铝镁': ['烨辉（中国）', '马钢', '首钢'],
      '热浸镀铝硅': ['烨辉（中国）', '马钢'],
      '镀铝锌彩涂': ['烨辉（中国）', '马钢'],
      '镀锌彩涂': ['烨辉（中国）', '马钢'],
      '锌铝镁彩涂': ['烨辉（中国）', '马钢'],
      '热轧钢卷': ['重钢', '马钢'],
      '冷轧钢卷': ['烨辉（中国）', '重钢', '马钢'],
      '轧硬钢卷': ['烨辉（中国）', '重钢', '马钢'],
      '热成型冷轧钢卷': ['马钢'],
      '热成型镀铝硅钢卷': ['马钢']
    };
    
    // 获取当前子分类对应的钢厂列表
    let steelMills = subcategorySteelMillMap[subcategoryName] || [];
    
    // 更新钢厂名称
    steelMills = steelMills.map(mill => steelMillNameMap[mill] || mill);
    
    console.log('钢厂列表:', steelMills);
    
    this.setData({
      suppliers: steelMills,
      supplierIndex: 0,
      selectedSupplier: steelMills[0] || ''
    });
  },
  
  // 选择生产钢厂
  selectSupplier(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      supplierIndex: index,
      selectedSupplier: this.data.suppliers[index]
    });
    console.log('选择的生产钢厂:', this.data.selectedSupplier);
  },
  
  // 跳转到订单信息页面
  goToOrderInfo() {
    const { categoryId, categoryName, subcategoryId, subcategoryName, selectedSupplier } = this.data;
    
    if (!selectedSupplier) {
      wx.showToast({ title: '请选择生产钢厂', icon: 'none' });
      return;
    }
    
    console.log('跳转到订单信息页面:', {
      categoryId,
      categoryName,
      subcategoryId,
      subcategoryName,
      selectedSupplier
    });
    
    // 跳转到订单信息页面
    wx.navigateTo({
      url: `/pages/orderInfo/orderInfo?categoryId=${categoryId}&categoryName=${categoryName}&subcategoryId=${subcategoryId}&subcategoryName=${subcategoryName}&supplier=${selectedSupplier}`
    });
  }
});