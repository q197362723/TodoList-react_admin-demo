import { Outlet } from 'react-router-dom';
import type { FC } from 'react';
const App: FC = () => {
  return (
    <div className="app-container">
      <Outlet />
      <div>this is app</div>
    </div>
  );
};

export default App;
