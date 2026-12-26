import { useRoutes } from 'react-router-dom';

import LoginPage from '@/pages/login/login';
import NotFoundPage from '@/pages/404';
import LayoutPage from '@/pages/layout/index';

const routeList = [
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <LayoutPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

const RenderRouter = () => {
  const elemeent = useRoutes(routeList);
  return elemeent;
};

export default RenderRouter;
