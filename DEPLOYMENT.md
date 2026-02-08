# Minecraft 社区版官网部署指南

## 项目结构
```
minecraft-community-website/
├── src/
│   ├── main.js          # JavaScript 逻辑
│   └── style.css        # CSS 样式
├── index.html          # 主页面
├── game.html           # 游戏页面
├── store.html          # 商城页面
├── community.html      # 社区页面
├── about.html          # 关于页面
├── package.json        # 项目配置
├── vite.config.js      # Vite 配置
└── DEPLOYMENT.md       # 部署指南
```

## 部署步骤

### 1. 安装依赖
首先，确保你已经安装了 Node.js 和 npm。然后在项目根目录运行以下命令：

```bash
npm install
```

#### 处理脚本执行限制

如果在 Windows 上遇到 "无法加载文件，因为在此系统上禁止运行脚本" 的错误，请按照以下步骤操作：

1. **以管理员身份运行 PowerShell**
2. **执行以下命令**：
   ```powershell
   Set-ExecutionPolicy RemoteSigned
   ```
3. **选择 "Y" 确认**
4. **然后重新运行**：
   ```bash
   npm install
   ```

在 macOS 或 Linux 上，如果遇到权限问题，可以使用：
```bash
sudo npm install
```

### 2. 构建项目
运行以下命令来构建项目：

```bash
npm run build
```

这将在 `dist` 目录中生成优化后的静态文件。

### 3. 部署到静态网站托管服务

你可以将 `dist` 目录中的文件部署到任何静态网站托管服务，例如：

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [AWS S3](https://aws.amazon.com/s3/)
- [Azure Static Web Apps](https://azure.microsoft.com/en-us/products/app-service/static)

### 4. 域名配置

你的域名是 `ourcraft-ce.xyz`，由 CluoDNS 注册。以下是配置步骤：

1. **登录 CluoDNS 控制面板**
   - 访问 CluoDNS 官网并登录你的账户

2. **设置 DNS 记录**
   - 找到你的域名 `ourcraft-ce.xyz`
   - 添加 A 记录，将域名指向你的服务器 IP 地址
   - 或者添加 CNAME 记录，将域名指向你的托管服务提供的域名

3. **验证域名配置**
   - 等待 DNS 记录生效（通常需要 5-30 分钟）
   - 使用 `ping ourcraft-ce.xyz` 命令验证域名是否正确解析

4. **部署网站文件**
   - 将 `dist` 目录中的所有文件上传到你的服务器或托管服务
   - 确保服务器配置正确，能够处理静态文件

5. **测试网站**
   - 在浏览器中访问 `https://ourcraft-ce.xyz`
   - 确保所有页面都能正常访问
   - 测试弹窗功能和社交媒体链接

### 5. 本地预览
如果你想在本地预览构建后的网站，可以运行：

```bash
npm run preview
```

## 功能说明

### 弹窗功能
- 网站加载后 2 秒会显示通往中国版的弹窗
- 无论用户选择是或否，都会显示通往官方版的弹窗
- 点击"是"会在新标签页打开对应网站
- 点击"否"会关闭弹窗

### 社交媒体链接
- Discord: https://discord.gg/K26CNDdJ9
- YouTube: https://m.youtube.com/feed/library
- Bilibili: https://space.bilibili.com/3494373375347371?spm_id_from=333.1007.0.0

### 响应式设计
网站支持响应式设计，在不同屏幕尺寸上都能正常显示。

### 动画效果
- 平滑滚动效果
- 导航栏滚动效果
- 卡片进入视口时的动画效果
- 弹窗动画效果

## 技术栈

- HTML5
- CSS3
- JavaScript (ES6+)
- Vite (构建工具)

## 自定义

### 修改弹窗链接
在 `src/main.js` 文件中，你可以修改以下代码来更改弹窗链接：

```javascript
// 中国版链接
chinaYesBtn.addEventListener('click', () => {
  window.open('https://www.minecraft.net/zh-hans', '_blank');
  // ...
});

// 官方版链接
officialYesBtn.addEventListener('click', () => {
  window.open('https://www.minecraft.net', '_blank');
  // ...
});
```

### 修改社交媒体链接
在 `index.html` 文件中，你可以修改以下代码来更改社交媒体链接：

```html
<div class="social-links">
  <a href="https://discord.gg/K26CNDdJ9" target="_blank" class="social-link discord">Discord</a>
  <a href="https://m.youtube.com/feed/library" target="_blank" class="social-link youtube">YouTube</a>
  <a href="https://space.bilibili.com/3494373375347371?spm_id_from=333.1007.0.0" target="_blank" class="social-link bilibili">Bilibili</a>
</div>
```

### 修改样式
在 `src/style.css` 文件中，你可以修改颜色、字体、布局等样式。

## 故障排除

### 弹窗不显示
- 检查 `src/main.js` 文件中的弹窗逻辑
- 确保 JavaScript 代码没有语法错误

### 样式问题
- 检查 `src/style.css` 文件中的样式代码
- 确保 CSS 选择器正确

### 链接问题
- 检查 HTML 文件中的链接地址
- 确保链接格式正确，包含 `http://` 或 `https://`

## 支持

如果你遇到任何问题，请通过以下方式联系我们：

- Discord: https://discord.gg/K26CNDdJ9
- YouTube: https://m.youtube.com/feed/library
- Bilibili: https://space.bilibili.com/3494373375347371?spm_id_from=333.1007.0.0
