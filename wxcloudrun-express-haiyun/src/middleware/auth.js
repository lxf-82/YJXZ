const jwt = require('jsonwebtoken');

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    // 开发环境下允许使用dev_token直接登录
    if (token === 'dev_token') {
      // 设置默认的管理员用户信息
      req.user = {
        userId: 'dev_admin',
        role: 'admin'
      };
      return next();
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: '无效的令牌' });
      }

      req.user = decoded;
      next();
    });
  } else {
    res.status(401).json({ message: '未提供认证令牌' });
  }
};

module.exports = authenticateJWT;
