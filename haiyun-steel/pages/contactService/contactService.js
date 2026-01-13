// contactService.js
const app = getApp();

Page({
  data: {
    expandedFaq: null // 当前展开的FAQ索引，null表示都未展开
  },

  onLoad() {
    // 页面加载时的初始化逻辑
  },

  // 拨打电话
  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: '02152382355',
      success: () => {
        console.log('拨打电话成功');
      },
      fail: (err) => {
        console.error('拨打电话失败:', err);
        wx.showToast({
          title: '拨打电话失败',
          icon: 'none'
        });
      }
    });
  },

  // 发送邮件
  sendEmail() {
    const email = 'haiyunsteel@163.com';
    wx.setClipboardData({
      data: email,
      success: () => {
        wx.showToast({
          title: '邮箱地址已复制',
          icon: 'success'
        });
      }
    });
    // 实际项目中可以使用wx.openEmail API或跳转到邮件应用
  },

  // 开始在线咨询
  startChat() {
    wx.showToast({
      title: '在线客服功能开发中',
      icon: 'none'
    });
    // 实际项目中应该跳转到在线聊天页面或调用聊天API
    // wx.navigateTo({
    //   url: '/pages/chat/chat'
    // });
  },

  // 切换FAQ展开/折叠状态
  toggleFaq(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      expandedFaq: this.data.expandedFaq === index ? null : index
    });
  }
});