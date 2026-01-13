// helpCenter.js
Page({
  data: {
    // 问题答案映射
    answers: {
      '如何注册账号？': '请点击登录页面下方的"注册"按钮，填写相关信息并上传开票资料，提交后等待审核通过即可。',
      '如何下单订购？': '登录后，在首页点击"开始订购"按钮，选择产品类型、生产钢厂，填写订购详情后提交订单。',
      '如何修改个人信息？': '在个人中心页面点击"个人信息"，进入个人信息页面后点击"编辑个人信息"按钮进行修改。',
      '如何查看订单状态？': '在个人中心页面点击"全部订单"或在首页点击"订单信息"，进入订单管理页面查看订单状态。',
      '如何联系客服？': '您可以通过以下方式联系客服：\n1. 客服电话：400-123-4567\n2. 客服邮箱：service@haiyunsteel.com\n3. 在个人中心页面点击"联系客服"。',
      '常见问题解答': '如有其他问题，请联系客服咨询。'  
    }
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 显示问题答案
  showAnswer(e) {
    const question = e.currentTarget.dataset.question || e.currentTarget.children[0].textContent;
    const answer = this.data.answers[question] || '暂无解答';
    
    wx.showModal({
      title: question,
      content: answer,
      showCancel: false,
      confirmText: '确定'
    });
  }
});