# Linux.SB 扩展主题

[English](README.md) | 简体中文

一个为 [Linux.SB](https://linux.sb/) 添加内置主题、图片主题和完整自定义主题功能的 Tampermonkey 用户脚本。

脚本直接集成到网站原有的[主题切换页面](https://linux.sb/theme_switch)，所有油猴主题设置均保存在本地 Tampermonkey 存储中。

## 功能特性

- 与网站原有主题切换页面集成
- 提供多套内置主题
- 支持不带背景图片的普通主题
- 支持带背景图片的角色主题
- 提供完整的自定义主题编辑器
- 覆盖网站使用的全部 36 个 CSS 变量
- 通过图片 URL 设置背景，无需上传文件
- 支持配置图片遮罩颜色和透明度
- 支持配置内容面板透明度
- 支持配置帖子楼层 Hover 透明度
- 使用 Tampermonkey 存储持久化配置
- 不修改网站账号中保存的官方主题
- 切换官方主题时自动停止油猴样式覆盖
- 支持桌面端和移动端布局

## 内置主题

### 普通主题

- 暮光紫
- 深海蓝
- 樱花粉
- 午夜青

### 图片主题

- 初音未来
- 御坂美琴

图片主题包含背景图片、遮罩、半透明面板以及帖子楼层 Hover 效果。

## 自定义主题

打开 [Linux.SB 主题切换页面](https://linux.sb/theme_switch)，找到“自定义主题”卡片并点击“编辑”。

编辑器支持配置：

- 主题名称
- 页面和面板颜色
- 文字和品牌颜色
- 边框和状态颜色
- 阴影和聚焦效果
- 字体大小和圆角
- 背景图片 URL
- 图片遮罩颜色和透明度
- 主要面板透明度
- 帖子楼层 Hover 透明度

背景图片 URL 为空时，自定义主题会作为普通配色主题运行。

填写以 `http://` 或 `https://` 开头的图片 URL 后，脚本会自动启用图片主题模式。

## 安装

### 前置要求

安装兼容的用户脚本管理器：

- [Tampermonkey](https://www.tampermonkey.net/)
- Violentmonkey 或其他兼容的用户脚本管理器

### 安装脚本

1. 下载仓库中的 `linux-sb-theme-demo.user.js`。
2. 使用 Tampermonkey 打开该文件。
3. 确认安装。
4. 打开或刷新：

   <https://linux.sb/theme_switch>

5. 在油猴扩展主题区域选择需要的主题。

## 使用方式

### 切换主题

1. 打开[主题切换页面](https://linux.sb/theme_switch)。
2. 找到油猴扩展主题区域。
3. 点击主题卡片中的“切换”。

主题选择会保存在 Tampermonkey 中，刷新页面后仍然有效。

### 恢复官方主题

可以使用以下任一方式：

- 选择“跟随官方”
- 切换任意网站官方主题

切换官方主题时，脚本会清除当前选择的油猴主题并移除样式覆盖。

用户保存的自定义主题配置不会被删除，之后仍可继续使用。

### 编辑自定义主题

1. 找到“自定义主题”卡片。
2. 点击“编辑”。
3. 修改主题变量。
4. 点击“保存并使用”。

可以使用“恢复默认配置”重置自定义主题。

## 工作原理

Linux.SB 使用 `:root` 下的 CSS 变量控制网站主题。

脚本会根据选中的主题生成额外样式：

```css
:root {
  --brand: #39c5bb !important;
  --brand-hover: #20a99f !important;
  --bg: #e9fffc !important;
  --panel: #ffffff !important;
  --text: #243b4a !important;
}
```

这些样式只在浏览器中生效，不会修改网站文件或服务端账号设置。

图片主题还会生成背景样式：

```css
body {
  background:
    linear-gradient(
      rgba(255, 255, 255, 0.3),
      rgba(255, 255, 255, 0.3)
    ),
    url("https://example.com/background.jpg")
    center / cover fixed no-repeat !important;
}
```

内容面板会使用半透明背景，使背景图片保持可见，同时保证正文可读性。

## 数据存储

脚本使用 Tampermonkey 存储 API：

```javascript
GM_getValue
GM_setValue
GM_deleteValue
```

保存的数据包括：

- 当前选择的油猴主题
- 自定义主题名称
- 自定义 CSS 变量
- 背景图片 URL
- 图片遮罩设置
- 面板透明度设置

配置数据不会被发送到外部服务器。

## 注意事项

- 背景图片通过用户提供的 URL 直接加载。
- 图片服务必须允许浏览器加载该图片。
- 如果远程图片被删除或禁止外链，背景将无法显示。
- 自定义 CSS 值不会经过完整语法解析，请填写有效的 CSS 值。
- 如果 Linux.SB 修改 HTML 或 CSS 结构，部分附加样式可能需要更新。
- 本项目与 Linux.SB 官方没有关联。

## 开发

用户脚本入口文件：

```text
linux-sb-theme-demo.user.js
```

修改脚本后，请更新用户脚本元信息中的版本号：

```javascript
// @version      1.3.0
```

使用 Node.js 检查 JavaScript 语法：

```bash
node --check linux-sb-theme-demo.user.js
```

## 许可证

本项目使用 [MIT License](LICENSE)。
