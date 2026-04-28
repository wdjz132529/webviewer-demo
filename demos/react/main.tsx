/**
 * React 18 演示 - 完整功能
 *
 * 展示如何使用 React 18 Hooks 封装 PDF 查看器组件
 */

// 导入 WebViewerUI 样式
import '@vpm-pdf/webviewer/dist/style.css';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { WebViewerUI } from '@vpm-pdf/webviewer';
import type { WebViewerUIConfig } from '@vpm-pdf/webviewer';

// ============================================
// React 组件定义
// ============================================

interface PDFViewerProps {
  url: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ url }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<WebViewerUI | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const config: WebViewerUIConfig = {
      annotationUser: '1',
      initialDoc: url,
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

    const viewer = new WebViewerUI(config, containerRef.current);
    viewerRef.current = viewer;

    // 事件监听
    viewer.on('pageChange', (data) => {
      console.log('页面变更:', data);
    });

    viewer.on('renderComplete', () => {
      setLoading(false);
      console.log('渲染完成');
    });

    viewer.on('zoomChange', (data) => {
      console.log('缩放变更:', data);
    });

    // 导出到全局方便调试
    (window as any).viewer = viewer;

    // 清理函数
    return () => {
      if (viewer) {
        viewer.dispose();
        viewerRef.current = null;
      }
    };
  }, [url]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      {loading && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.9)',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #667eea',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: 16,
            }}
          />
          <p>正在加载 PDF...</p>
        </div>
      )}
    </div>
  );
};

// ============================================
// 样式注入
// ============================================

const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ============================================
// 应用挂载
// ============================================

const container = document.getElementById('app');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <PDFViewer url="/demos/assets/sample.pdf" />
    </React.StrictMode>
  );
  console.log('React 18 WebViewerUI 已初始化');
}
