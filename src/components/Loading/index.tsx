import { Spin } from 'antd';
import './Loading.scss';

interface LoadingProps {
  tip?: string;
  fullScreen?: boolean;
}

export function Loading({ tip = 'Loading...', fullScreen = false }: LoadingProps) {
  return (
    <div className={fullScreen ? 'app-loading app-loading--fullscreen' : 'app-loading'}>
      <Spin size="large" tip={tip} />
    </div>
  );
}
