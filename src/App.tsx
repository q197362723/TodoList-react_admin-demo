import type { FC } from 'react';
import { IntlProvider } from 'react-intl';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import RenderRouter from '@/routes';
import type { AppState } from '@/stores';
import { useDispatch } from 'react-redux';
import { setGlobalState } from './stores/global.store';
import { useEffect, Suspense } from 'react';
import enUS from 'antd/es/locale/en_US';
import zhCN from 'antd/es/locale/zh_CN';
import { ConfigProvider, Spin, theme as antdTheme } from 'antd';
import { HistoryRouter, history } from '@/routes/history';

import { LocaleFormatter, localeConfig } from './locales';
const App: FC = () => {
  const { locale } = useSelector((state: AppState) => state.user); // 从 store 中获取 locale  中英文
  const { theme, loading } = useSelector((state: AppState) => state.global); // 从 store 中获取 theme 主题和 loading 加载状态
  const dispatch = useDispatch();

  const setTheme = (dark = true) => {
    dispatch(
      setGlobalState({
        theme: dark ? 'light' : 'dark',
      })
    );
  };
  useEffect(() => {
    setTheme(theme === 'dark');
    if (!localStorage.getItem('theme')) {
      const mql = window.matchMedia('(prefers-color-scheme: dark)'); // 监听系统主题变化

      function matchMode(e: MediaQueryListEvent) {
        setTheme(e.matches);
      }
      mql.addEventListener('change', matchMode);
    }
  }, []);
  useEffect(() => {
    if (locale === 'en_US') {
      dayjs.locale('en');
    } else if (locale === 'zh_CN') {
      dayjs.locale('zh');
    }
  }, [locale]);
  // IntlProvider 要求 BCP 47 标签（连字符），项目存储用下划线，需转换

  const getAntdLocale = () => {
    if (locale === 'en_US') {
      return enUS;
    } else if (locale === 'zh_CN') {
      return zhCN;
    }
  };

  return (
    <ConfigProvider
      locale={getAntdLocale()} // 从 store 中获取 locale  中英文
      componentSize="middle"
      theme={{
        token: { colorPrimary: '#13c2c2' }, //设计令牌
        algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm, //明暗算法
      }}
    >
      <IntlProvider locale={locale.split('_')[0]} messages={localeConfig[locale]}>
        <HistoryRouter history={history}>
          <Suspense fallback={null}>
            <Spin // 加载状态
              spinning={loading}
              className="app-loading-wrapper"
              style={{
                backgroundColor:
                  theme === 'dark' ? 'rgba(0, 0, 0, 0.44)' : 'rgba(255, 255, 255, 0.44)',
              }}
              description={<LocaleFormatter id="gloabal.tips.loading" />}
            ></Spin>
            <RenderRouter />
          </Suspense>
        </HistoryRouter>
      </IntlProvider>
    </ConfigProvider>
  );
};

export default App;
