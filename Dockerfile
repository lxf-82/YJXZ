# 使用Node.js官方镜像作为基础
FROM node:16-alpine

# 设置工作目录
WORKDIR /app

# 复制package.json和package-lock.json
COPY package*.json ./

# 安装依赖
RUN npm install --production

# 复制源代码
COPY . .

# 暴露端口80（与云托管设置一致）
EXPOSE 80

# 启动服务
CMD ["npm", "start"]
