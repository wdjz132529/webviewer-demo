/**
 * Vue 3 演示 - 完整功能
 *
 * 展示如何使用 Vue 3 Composition API 封装 PDF 查看器组件
 */

// 导入 WebViewerUI 样式
import '@vpm-pdf/webviewer/dist/style.css';
import { createApp, ref, onMounted, onBeforeUnmount, h } from 'vue';
import { WebViewerUI } from '@vpm-pdf/webviewer';
import type { WebViewerUIConfig } from '@vpm-pdf/webviewer';

// ============================================
// 样式注入
// ============================================

const style = document.createElement('style');
style.textContent = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  #app {
    width: 100%;
    height: 100%;
  }
  .pdf-viewer-container {
    width: 100%;
    height: 100%;
    position: relative;
  }

  .viewer-container {
    width: 100%;
    height: 100%;
  }

  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.9);
    z-index: 1000;
  }

  .loading-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ============================================
// Vue 组件定义（使用渲染函数，不需要模板编译器）
// ============================================

const PDFViewer = {
  setup() {
    const viewerContainer = ref<HTMLDivElement | null>(null);
    const loading = ref(true);
    let viewer: WebViewerUI | null = null;

    onMounted(async () => {
      console.log('Vue 组件已挂载，开始初始化 WebViewerUI');
      
      const container = viewerContainer.value;
      if (!container) {
        console.error('viewerContainer 为空');
        return;
      }

      try {
        const config: WebViewerUIConfig = {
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
        };

        viewer = new WebViewerUI(config, container);

        // 事件监听
        viewer.on('pageChange', (data) => {
          console.log('页面变更:', data);
        });

        viewer.on('renderComplete', () => {
          loading.value = false;
          console.log('渲染完成');
        });

        viewer.on('zoomChange', (data) => {
          console.log('缩放变更:', data);
        });

        // 导出到全局方便调试
        (window as any).viewer = viewer;
        
        console.log('WebViewerUI 初始化成功', viewer);
      } catch (error) {
        console.error('WebViewerUI 初始化失败:', error);
        loading.value = false;
      }
    });

    onBeforeUnmount(() => {
      if (viewer) {
        viewer.dispose();
        viewer = null;
      }
    });

    // 使用渲染函数代替 template
    return () => h('div', { class: 'pdf-viewer-container' }, [
      h('div', { ref: viewerContainer, class: 'viewer-container' }),
      loading.value ? h('div', { class: 'loading-overlay' }, [
        h('div', { class: 'loading-spinner' }),
        h('p', {}, '正在加载 PDF...')
      ]) : null
    ]);
  },
};

// ============================================
// 应用挂载
// ============================================

const app = createApp(PDFViewer);
app.mount('#app');

console.log('Vue 3 应用已挂载');
