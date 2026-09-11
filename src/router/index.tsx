import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { BasicLayout } from '@/components/layout/BasicLayout';
import { Loading } from '@/components/Loading';

const Home = lazy(() => import('@/views/Home'));
const NotFound = lazy(() => import('@/views/NotFound'));

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<Loading />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<Home />),
      },
      {
        path: '*',
        element: withSuspense(<NotFound />),
      },
    ],
  },
]);
