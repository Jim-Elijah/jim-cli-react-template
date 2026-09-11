import { RouterProvider } from 'react-router-dom';
import { ConfigProvider, App as AntdApp } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AppProvider } from '@/store/AppContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { router } from '@/router';

export default function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <AntdApp>
        <ErrorBoundary>
          <AppProvider>
            <RouterProvider router={router} />
          </AppProvider>
        </ErrorBoundary>
      </AntdApp>
    </ConfigProvider>
  );
}
