import type { FC } from 'react';
import { Layout } from 'antd';
import HeaderComponent from './header';

const LayoutPage: FC = () => {
  return (
    <Layout className="layout-page">
      <HeaderComponent collapsed={false} toggel={() => {}} />
    </Layout>
  );
};

export default LayoutPage;
