// productCategory.js
const app = getApp();

Page({
  data: {
    categories: []
  },
  
  onLoad() {
    // 显示底部导航栏
    wx.showTabBar();
    
    // 获取分类数据
    if (app.globalData.categories && app.globalData.categories.length > 0) {
      this.setData({
        categories: app.globalData.categories
      });
    } else {
      // 添加模拟分类数据
      const mockCategories = [
        {
          id: '1',
          name: '涂镀产品',
          subcategories: [
            { id: '1-1', name: '热浸镀铝锌' },
            { id: '1-2', name: '热浸镀锌' },
            { id: '1-3', name: '热浸镀锌铝镁' },
            { id: '1-4', name: '热浸镀铝硅' }
          ]
        },
        {
          id: '2',
          name: '彩涂产品',
          subcategories: [
            { id: '2-1', name: '镀铝锌彩涂' },
            { id: '2-2', name: '镀锌彩涂' },
            { id: '2-3', name: '锌铝镁彩涂' }
          ]
        },
        {
          id: '3',
          name: '冷热轧系',
          subcategories: [
            { id: '3-1', name: '热轧钢卷' },
            { id: '3-2', name: '轧硬钢卷' },
            { id: '3-3', name: '冷轧钢卷' }
          ]
        },
        {
          id: '4',
          name: '汽车热成型钢',
          subcategories: [
            { id: '4-1', name: '热成型冷轧钢卷' },
            { id: '4-2', name: '热成型镀铝硅钢卷' }
          ]
        }
      ];
      this.setData({
        categories: mockCategories
      });
      // 同时更新全局数据
      app.globalData.categories = mockCategories;
    }
    console.log('分类数据:', this.data.categories);
  },
  
  // 选择子分类
  selectSubCategory(e) {
    const { categoryId, categoryName, subcategoryId, subcategoryName } = e.currentTarget.dataset;
    
    console.log('选择了子分类:', {
      categoryId,
      categoryName,
      subcategoryId,
      subcategoryName
    });
    
    // 跳转到产品详情页面
    wx.navigateTo({
      url: `/pages/productDetail/productDetail?categoryId=${categoryId}&categoryName=${categoryName}&subcategoryId=${subcategoryId}&subcategoryName=${subcategoryName}`
    });
  }
});