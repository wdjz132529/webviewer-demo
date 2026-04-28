# @vpm-pdf/webviewer 演示项目

纯前端 PDF 查看和注释库的多框架演示项目。

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

开发服务器启动后会自动打开演示选择页面。

## 演示内容

- 🌐 **原生 HTML/JS** - 零依赖完整功能演示
- 🟢 **Vue 3** - Composition API 封装演示
- ⚛️ **React 18** - Hooks 封装演示

每个演示都包含完整的 PDF 查看和注释功能：
- 工具栏（缩放、翻页、旋转）
- 侧边栏（缩略图、书签、注释）
- 注释功能（添加、编辑、回复）
- 打印功能

## 在自己的项目中使用

### 安装

```bash
npm install @vpm-pdf/webviewer pdfjs-dist
```

### 原生 HTML/JS 使用示例

```typescript
import { WebViewerUI } from '@vpm-pdf/webviewer';

const viewer = new WebViewerUI(
  {
    initialDoc: '/path/to/document.pdf',
    annotationUser: '1',
    theme: 'light',
    showToolbar: true,
    showSidebar: true,
  },
  '#container'
);

viewer.on('pageChange', (data) => console.log('页面变更:', data));
```

### Vue 3 使用示例

```vue
<template>
  <div ref="viewerContainer" style="width: 100%; height: 100%"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { WebViewerUI } from '@vpm-pdf/webviewer';

const viewerContainer = ref(null);
let viewer = null;

onMounted(() => {
  viewer = new WebViewerUI(
    {
      initialDoc: '/path/to/document.pdf',
      annotationUser: '1',
    },
    viewerContainer.value
  );
});

onBeforeUnmount(() => {
  if (viewer) viewer.dispose();
});
</script>
```

### React 18 使用示例

```tsx
import React, { useEffect, useRef } from 'react';
import { WebViewerUI } from '@vpm-pdf/webviewer';

function PDFViewer() {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    viewerRef.current = new WebViewerUI(
      {
        initialDoc: '/path/to/document.pdf',
        annotationUser: '1',
      },
      containerRef.current
    );

    return () => {
      viewerRef.current?.dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100vh' }} />;
}

export default PDFViewer;
```

## 相关链接

- [npm 包](https://packages.aliyun.com/67035eafb3461cc0f3466641/npm/npm-registry/@vpm-pdf/webviewer)
- [GitHub 仓库](https://github.com/vpm-pdf/webviewer)
- [项目宪章](https://github.com/vpm-pdf/webviewer/blob/main/docs/constitution/constitution.md)

## License

MIT
