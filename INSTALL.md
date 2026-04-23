# 灵感速记 (InstaNote) - 安装和使用指南

## 🎉 项目已创建完成！

### ✨ 核心特性

1. **Mac 风格设计**
   - 优雅的 macOS 风格界面
   - 圆角按钮和平滑动画
   - 系统字体 (-apple-system)
   - Mac 风格滚动条

2. **极简编辑体验**
   - 纯文本编辑，轻量无负担
   - 专注内容本身，去除多余干扰

3. **笔记管理**
   - 创建、删除、切换笔记
   - 自动保存（输入 500ms 后自动保存）
   - 笔记标题自动提取内容首行
   - 笔记列表显示标题和预览
   - 云同步（使用 Chrome Storage Sync）

---

## 📦 安装步骤

### 1. 在 Chrome 中加载扩展

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 打开右上角的「开发者模式」
4. 点击「加载已解压的扩展程序」
5. 选择此目录：`/Users/sunshibao/Desktop/www/web/ChromeExtensions/markdown-notes-extension`
6. 完成！扩展图标会出现在浏览器工具栏

### 2. 使用方法

- **新建笔记**：点击左上角蓝色 ➕ 按钮
- **删除笔记**：点击红色 🗑️ 按钮
- **编辑笔记**：直接输入文字，标题自动取首行内容
- **自动保存**：无需手动保存，输入后自动保存

---

## 🎨 设计亮点

### Mac 风格元素
- 按钮：圆角 6px，微妙阴影，悬停效果
- 颜色：系统蓝 (#007AFF)、系统红 (#FF3B30)
- 字体：San Francisco (SF) 系统字体
- 间距：符合 Apple 人机界面指南

## 📁 项目结构

```
markdown-notes-extension/
├── manifest.json          # 扩展配置
├── popup.html            # 主界面
├── css/
│   └── style.css         # Mac 风格样式
├── js/
│   ├── popup.js          # 核心逻辑
│   └── background.js     # 后台服务
├── icons/                # 扩展图标
├── _locales/             # 国际化
│   ├── en/
│   └── zh_CN/
└── img/                  # 其他图片资源
```

---

## 🔧 技术栈

- **Manifest V3** - 最新的 Chrome 扩展规范
- **Vanilla JavaScript** - 无框架，轻量高效
- **Chrome Storage Sync API** - 云同步存储

---

## 🚀 后续优化建议

- [ ] 添加搜索功能
- [ ] 支持标签分类
- [ ] 导出为 TXT/PDF
- [ ] 主题切换（浅色/深色）
- [ ] 快捷键支持
- [ ] 本地备份功能

---

## 📝 注意事项

1. Chrome Storage Sync 有容量限制（100KB），适合存储文本笔记
2. 支持离线使用，无需联网

---

祝使用愉快！🎉
