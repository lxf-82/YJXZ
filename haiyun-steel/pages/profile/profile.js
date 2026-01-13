// profile.js
const app = getApp();

Page({
  data: {
    userInfo: {}
  },

  onLoad() {
    // 获取用户信息
    this.getUserInfo();
  },

  onShow() {
    // 页面显示时刷新用户信息
    this.getUserInfo();
  },

  // 获取用户信息
  getUserInfo() {
    console.log('获取用户信息');
    const userInfo = app.globalData.userInfo || {};
    this.setData({
      userInfo: userInfo || {}
    });
  },

  // 编辑个人资料
  editProfile() {
    console.log('编辑个人资料');
    wx.navigateTo({
      url: '/pages/personalInfo/personalInfo'
    });
  },

  // 上传头像
  uploadAvatar() {
    console.log('上传头像');
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        // 这里可以添加上传到服务器的逻辑
        // 暂时使用本地临时路径作为头像URL
        const userInfo = this.data.userInfo || {};
        userInfo.avatarUrl = tempFilePaths[0];
        
        // 更新本地数据
        this.setData({
          userInfo
        });
        
        // 更新全局数据
        app.globalData.userInfo = userInfo;
        
        wx.showToast({
          title: '头像上传成功',
          icon: 'success',
          duration: 1500
        });
      },
      fail: (res) => {
        console.log('选择图片失败:', res);
      }
    });
  },

  // 跳转到个人信息页面
  goToPersonalInfo() {
    console.log('跳转到个人信息页面');
    wx.navigateTo({
      url: '/pages/personalInfo/personalInfo'
    });
  },

  // 跳转到公司信息页面
  goToCompanyInfo() {
    console.log('跳转到公司信息页面');
    wx.navigateTo({
      url: '/pages/companyInfo/companyInfo'
    });
  },

  // 跳转到修改业务员页面
  goToSalesmanInfo() {
    console.log('跳转到修改业务员页面');
    wx.navigateTo({
      url: '/pages/salesmanInfo/salesmanInfo'
    });
  },

  // 跳转到安全设置页面
  goToSecurity() {
    console.log('跳转到安全设置页面');
    wx.navigateTo({
      url: '/pages/security/security'
    });
  },

  // 跳转到全部订单页面
  goToAllOrders() {
    console.log('跳转到全部订单页面');
    wx.switchTab({
      url: '/pages/orderManagement/orderManagement'
    });
  },

  // 跳转到待处理订单页面
  goToPendingOrders() {
    console.log('跳转到待处理订单页面');
    // 先跳转到订单管理页面
    wx.switchTab({
      url: '/pages/orderManagement/orderManagement',
      success: () => {
        // 跳转到订单管理页面后，通过全局变量传递筛选参数
        const app = getApp();
        app.globalData.orderFilter = 'pending';
      }
    });
  },

  // 跳转到已完成订单页面
  goToCompletedOrders() {
    console.log('跳转到已完成订单页面');
    // 先跳转到订单管理页面
    wx.switchTab({
      url: '/pages/orderManagement/orderManagement',
      success: () => {
        // 跳转到订单管理页面后，通过全局变量传递筛选参数
        const app = getApp();
        app.globalData.orderFilter = 'completed';
      }
    });
  },

  // 跳转到已取消订单页面
  goToCancelledOrders() {
    console.log('跳转到已取消订单页面');
    // 先跳转到订单管理页面
    wx.switchTab({
      url: '/pages/orderManagement/orderManagement',
      success: () => {
        // 跳转到订单管理页面后，通过全局变量传递筛选参数
        const app = getApp();
        app.globalData.orderFilter = 'cancelled';
      }
    });
  },

  // 跳转到帮助中心页面
  goToHelpCenter() {
    console.log('跳转到帮助中心页面');
    wx.navigateTo({
      url: '/pages/helpCenter/helpCenter'
    });
  },

  // 跳转到意见反馈页面
  goToFeedback() {
    console.log('跳转到意见反馈页面');
    wx.navigateTo({
      url: '/pages/feedback/feedback'
    });
  },

  // 跳转到关于我们页面
  goToAboutUs() {
    console.log('跳转到关于我们页面');
    wx.navigateTo({
      url: '/pages/aboutUs/aboutUs'
    });
  },

  // 退出登录
  logout() {
    console.log('退出登录');
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息
          app.globalData.userInfo = null;
          
          // 跳转到登录页面
          wx.redirectTo({
            url: '/pages/index/index'
          });
        }
      }
    });
  }
});