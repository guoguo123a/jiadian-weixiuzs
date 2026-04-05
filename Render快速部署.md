# Render 快速部署指南（最简单！）

## 🚀 只需要 5 步，10 分钟完成！

---

## 第一步：准备代码文件

### 1.1 确保您有这些文件
在 `backend-simple` 文件夹中，应该有：
- ✅ `server.js`
- ✅ `customer-manager.html`
- ✅ `package.json`
- ✅ `.gitignore`

### 1.2 创建 GitHub 仓库

1. 访问：https://github.com/
2. 登录或注册账号
3. 点击右上角 "+" → "New repository"
4. 仓库名称：`jiadian-backend`（或随便起个名字）
5. 选择 "Public"（公开）
6. 点击 "Create repository"

### 1.3 上传代码

**最简单的方式 - 直接在网页上传：**

1. 在刚创建的仓库页面，点击 "uploading an existing file"
2. 打开文件夹：`c:\Users\Administrator\Desktop\家电维修助手2\backend-simple`
3. 把这个文件夹里的**所有文件**拖进去
4. 在底部输入提交信息："Initial commit"
5. 点击 "Commit changes"

---

## 第二步：注册 Render 账号

1. 访问：https://render.com/
2. 点击右上角 "Get Started"
3. 选择 "Continue with GitHub"
4. 授权 Render 访问您的 GitHub

---

## 第三步：部署项目

1. 登录 Render 后，点击 "New +" → "Web Service"
2. 选择您刚才创建的 GitHub 仓库（`jiadian-backend`）
3. 点击 "Connect"
4. 填写配置：
   - **Name**: `jiadian-backend`（随便填）
   - **Region**: 选择新加坡或日本（离中国近）
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. 点击 "Create Web Service"

---

## 第四步：配置数据持久化（重要！）

1. 等待部署完成（约 1-2 分钟）
2. 在项目页面，点击 "New +" → "Disk"
3. 填写配置：
   - **Name**: `data`
   - **Mount Path**: `/opt/render/project/src/data`
   - **Size**: `1 GB`（足够用了）
4. 点击 "Create Disk"
5. 在项目页面，点击 "Environment"
6. 添加环境变量：
   - **Key**: `DATA_DIR`
   - **Value**: `/opt/render/project/src/data`
7. 点击 "Save Changes"
8. Render 会自动重新部署

---

## 第五步：访问您的管理后台！

1. 部署完成后，在项目页面顶部会看到一个地址，类似：
   `https://jiadian-backend.onrender.com`
2. 点击这个地址，然后在后面加上：
   `/backend/customer-manager.html`
3. 完整地址示例：
   `https://jiadian-backend.onrender.com/backend/customer-manager.html`
4. 打开这个地址，就可以使用管理后台了！

---

## 📋 完整的检查清单

- [ ] GitHub 仓库已创建
- [ ] 代码已上传到 GitHub
- [ ] Render 账号已注册
- [ ] Web Service 已创建
- [ ] Disk（数据盘）已添加
- [ ] 环境变量已配置
- [ ] 可以访问管理后台
- [ ] 测试生成激活码功能

---

## 🎉 完成！

现在您的管理后台已经 24 小时在线了！

### 如何使用：
1. 保存您的管理后台地址（添加到书签）
2. 有客户购买时，打开地址生成激活码
3. 把激活码发给客户
4. 在管理后台记录客户信息

---

## 💡 小贴士

1. **免费额度**：Render 免费版足够支持数百个客户
2. **数据备份**：定期在管理后台导出数据（可以截图或复制）
3. **自定义域名**：如果需要，可以在 Render 配置自己的域名
4. **访问速度**：选择新加坡或日本的服务器，速度很快

---

## 🆘 如果遇到问题

### 问题1：部署失败
- 查看 Render 的 "Logs" 标签页
- 确保 package.json 里的 start 命令是 `node server.js`

### 问题2：数据丢失
- 确保已添加 Disk（数据盘）
- 确保环境变量 DATA_DIR 已配置

### 问题3：访问慢
- 选择新加坡或日本的服务器区域
- Render 免费版偶尔会有冷启动，第一次打开稍等几秒

---

## 📞 需要帮助？

如有问题，请联系：
- 微信：429775422

---

## 🎊 祝您生意兴隆！
