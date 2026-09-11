import { Layout, Menu, Typography, theme } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '@/store/AppContext';
import { Loading } from '@/components/Loading';
import './BasicLayout.scss';

const { Header, Content, Footer } = Layout;

const menuItems = [
  {
    key: '/',
    label: 'Home',
  },
];

export function BasicLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { globalLoading, user } = useAppContext();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout className="basic-layout">
      <Header className="basic-layout__header">
        <Typography.Title level={4} className="basic-layout__brand">
          {import.meta.env.VITE_APP_TITLE}
        </Typography.Title>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => {
            void navigate(key);
          }}
          className="basic-layout__menu"
        />
        {user ? <span className="basic-layout__user">{user.name}</span> : null}
      </Header>
      <Content className="basic-layout__content">
        <div
          className="basic-layout__panel"
          style={{
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </div>
      </Content>
      <Footer className="basic-layout__footer">
        jim-cli-react-template · {import.meta.env.VITE_APP_ENV}
      </Footer>
      {globalLoading ? <Loading fullScreen /> : null}
    </Layout>
  );
}
