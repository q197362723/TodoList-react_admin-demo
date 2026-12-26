import { apiLogin } from '@/api/user.api';
import { setUserItem } from '@/stores/user.store';
import { apiLogout } from '@/api/user.api';

export const loginAsync = (payload: any) => {
  return async (dispatch) => {
    const { result, status } = await apiLogin(payload);

    if (status) {
      localStorage.setItem('t', result.token);
      localStorage.setItem('username', result.username);
      dispatch(
        setUserItem({
          logged: true,
          username: result.username,
        })
      );

      return true;
    }

    return false;
  };
};

export const logoutAsync = () => {
  return async (dispatch) => {
    const { status } = await apiLogout({ token: localStorage.getItem('t')! });
    if (status) {
      localStorage.clear();
      dispatch(
        setUserItem({
          logged: false,
        })
      );
      return true;
    }
    return false;
  };
};
