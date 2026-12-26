import { createBrowserHistory } from 'history';
import { useLayoutEffect, useState, createElement } from 'react';
import { Router } from 'react-router-dom';
import type { FC, ReactNode } from 'react';

//浏览器地址栏和前后退的遥控器,封装了浏览器的historyapi，提供一套统一方法来操作url

export const history = createBrowserHistory();

interface HistoryRouterProps {
  history: typeof history; //必须传入一个history实例
  children: ReactNode; //必须传入子元素
}

// 自定义historyRouter是为了导出一个全局history实例,让非组件代码(如请求拦截器)也能调用history实例,也能调用history.push做路由跳转,这是browserRouter做不到
export const HistoryRouter: FC<HistoryRouterProps> = ({ history, children }) => {
  const [state, setState] = useState({
    action: history.action,
    location: history.location,
  });
  useLayoutEffect(() => {
    history.listen(setState); //url变化，更新state
  }, [history]);
  return createElement(Router, Object.assign({ children, navigator: history }, state));
};

export default history;
