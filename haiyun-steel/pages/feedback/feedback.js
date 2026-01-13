// feedback.js
Page({
  data: {
    feedbackTypes: ['功能建议', 'bug反馈', '使用问题', '其他'],
    typeIndex: 0,
    content: '',
    contact: '',
    images: []
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 选择反馈类型
  bindTypeChange(e) {
    this.setData({
      typeIndex: e.detail.value
    });
  },

  // 输入反馈内容
  bindContentInput(e) {
    this.setData({
      content: e.detail.value
    });
  },

  // 输入联系方式
  bindContactInput(e) {
    this.setData({
      contact: e.detail.value
    });
  },

  // 选择图片
  chooseImage() {
    wx.chooseImage({
      count: 3, // 最多选择3张图片
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({
          images: this.data.images.concat(tempFilePaths)
        });
      }
    });
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({
      images
    });
  },

  // 提交反馈
  submitFeedback() {
    const { content, contact } = this.data;
    
    if (!content) {
      wx.showToast({
        title: '请输入反馈内容',
        icon: 'none'
      });
      return;
    }
    
    if (!contact) {
      wx.showToast({
        title: '请输入联系方式',
        icon: 'none'
      });
      return;
    }
    
    // 模拟提交反馈
    wx.showToast({
      title: '反馈提交成功',
      icon: 'success'
    });
    
    // 延迟返回上一页
    setTimeout(() => {
      this.goBack();
    }, 1500);
    
    // 实际项目中应该调用后端API提交反馈
  }
});