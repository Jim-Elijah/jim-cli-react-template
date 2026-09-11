import { Button, Space, Typography } from 'antd';
import { useAppContext } from '@/store/AppContext';
import './Home.scss';

export default function Home() {
  const { user, setUser, logout } = useAppContext();

  return (
    <div className="home-page">
      <Typography.Title level={2}>Welcome</Typography.Title>
      <Typography.Paragraph type="secondary">
        React + Vite + TypeScript + Ant Design template with Context, Axios, and Sass.
      </Typography.Paragraph>

      <Space>
        {user ? (
          <>
            <Typography.Text>Signed in as {user.name}</Typography.Text>
            <Button onClick={logout}>Sign out</Button>
          </>
        ) : (
          <Button
            type="primary"
            onClick={() => {
              setUser({ id: '1', name: 'Demo User' });
            }}
          >
            Demo sign in
          </Button>
        )}
      </Space>
    </div>
  );
}
