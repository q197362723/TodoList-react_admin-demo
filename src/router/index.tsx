import { createBrowserRouter } from 'react-router-dom';
import App from '../App.tsx';
import Login from '@/pages/Login/index.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    // 子路由用相对路径，绝对路径 '/login' 挂不到父路由下，React Router 会直接报错
    children: [{ path: 'login', element: <Login /> }],
  },
]);

export default router;
