/**
 * 原生 HTML/JS 演示 - 完整功能初始化
 *
 * 展示如何使用原生 JavaScript 初始化完整的 PDF 查看器
 */

// 导入 WebViewerUI 样式
import '@vpm-pdf/webviewer/dist/style.css';
import { WebViewerUI } from '@vpm-pdf/webviewer';

// ============================================
// 零配置初始化 - 仅需一行代码
// ============================================

const viewer = new WebViewerUI(
  {
    annotationUser: '1',
    initialDoc: '/demos/assets/sample.pdf',
    theme: 'light',
    showToolbar: true,
    showSidebar: true,
    sidebarPanel: 'thumbnails',
    interactions: {
      zoom: true,
      pageNavigation: true,
      textSelection: true,
      keyboardShortcuts: true,
    },
    onError: (error) => console.error('错误:', error),
  },
  '#app'
);

// ============================================
// 事件监听（可选）
// ============================================

viewer.on('pageChange', (data) => {
  console.log('页面变更:', data);
});

viewer.on('renderComplete', (data) => {
  console.log('渲染完成:', data);
});

viewer.on('zoomChange', (data) => {
  console.log('缩放变更:', data);
});

// ============================================
// 导出全局变量（方便控制台调试）
// ============================================

(window as any).viewer = viewer;

console.log('WebViewerUI 已初始化', viewer);
