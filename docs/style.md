# CopilotSidebar 样式修改指南

## 方式一：CSS 变量（推荐）

CopilotKit 暴露了一套 CSS 自定义属性，在 `src/app/globals.css` 里覆盖即可，无需改组件代码。

```css
:root {
  --copilot-kit-primary-color: #6366f1;
  --copilot-kit-background-color: #ffffff;
  --copilot-kit-separator-color: #e5e7eb;
  --copilot-kit-scrollbar-color: #d1d5db;
  --copilot-kit-response-button-color: #6b7280;
  --copilot-kit-response-button-background-color: #f3f4f6;
  --copilot-kit-muted-color: #9ca3af;
}
```

`--copilot-kit-primary-color` 也可以通过内联 style 动态修改（如 `page.tsx` 中已有的用法），实现运行时主题切换。

## 方式二：width prop

`CopilotSidebar` 接受 `width` prop 控制侧边栏宽度：

```tsx
<CopilotSidebar
  width={400}       // number（px）
  // width="30vw"   // 或字符串
  labels={{ ... }}
/>
```

## 方式三：全局 CSS 类名覆盖

CopilotKit 组件有固定的 class 名，可以在 `globals.css` 中直接覆盖。用浏览器 DevTools 检查元素确认具体 class 名。

常用 class：

| Class | 对应区域 |
|---|---|
| `.copilotKitSidebar` | 侧边栏容器 |
| `.copilotKitChat` | 聊天区整体 |
| `.copilotKitAssistantMessage` | AI 消息气泡 |
| `.copilotKitUserMessage` | 用户消息气泡 |
| `.copilotKitInput` | 输入框区域 |

示例：

```css
.copilotKitSidebar {
  border-radius: 12px 0 0 12px;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.1);
}

.copilotKitAssistantMessage {
  background: #f0f4ff;
  border-radius: 12px;
}
```

## 优先级建议

1. 颜色 / 字体等主题 → 用 **CSS 变量**
2. 宽度 → 用 **`width` prop**
3. 特定组件结构或间距 → 用 **class 名覆盖**
