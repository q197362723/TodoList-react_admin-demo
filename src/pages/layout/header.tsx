import type { FC } from 'react';

import { Layout } from 'antd';
import { theme as antTheme, Tooltip } from 'antd';
import { useSelector } from 'react-redux';
import type { AppState } from '@/stores/index';
import ReactSvg from '@/assets/logo/react.svg';
import AntdSvg from '@/assets/logo/antd.svg';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { useLocale } from '@/locales';
import { createElement } from 'react';
import SunSvg from '@/assets/header/sun.svg';
import MoonSvg from '@/assets/header/moon.svg';
import { setGlobalState } from '@/stores/global.store';
import { useDispatch } from 'react-redux';
import HeaderNoticeComponent from './notice';

const { Header } = Layout;

interface HeaderProps {
  collapsed: boolean;
  toggel: () => void;
}

const HeaderComponent: FC<HeaderProps> = ({ collapsed, toggel }) => {
  const token = antTheme.useToken();
  const { theme } = useSelector((state: AppState) => state.global);
  const { formatMessage } = useLocale();
  const { device } = useSelector((state: AppState) => state.user);
  const dispatch = useDispatch();

  const onChangeTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    dispatch(
      setGlobalState({
        theme: newTheme,
      })
    );
  };

  return (
    <Header className="layout-page-header bg-2" style={{ backgroundColor: token.token.colorBgContainer }}>
      {device === 'MOBILE' && (
        <div className="logo" style={{ width: collapsed ? 80 : 200 }}>
          <img src={ReactSvg} alt="" style={{ marginRight: collapsed ? '2px' : '20px' }} />
          <img src={AntdSvg} alt="" />
        </div>
      )}
      <div className="layout-page-header-main">
        <div onClick={toggel}>
          <span id="sidebar-trigger">{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</span>
        </div>
        <div className="actions">
          <Tooltip
            title={formatMessage({
              id: theme === 'dark' ? 'gloabal.tips.theme.lightTooltip' : 'gloabal.tips.theme.darkTooltip',
            })}
          >
            <span>
              {createElement(theme === 'dark' ? SunSvg : MoonSvg, {
                onClick: onChangeTheme,
              })}
            </span>
          </Tooltip>
          <HeaderNoticeComponent />
        </div>
      </div>
    </Header>
  );
};

export default HeaderComponent;
