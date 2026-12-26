import type { LoginParams } from '@/interface/user/login';
import type { FC } from 'react';
import type { AppDispatch } from '@/stores';
import { useDispatch } from 'react-redux';
import { Form, Input, Checkbox, Button, theme as antdTheme } from 'antd';
import { useLocale, LocaleFormatter } from '@/locales';
import './index.less';
import { loginAsync } from '../../stores/user.action';
import { formatSearch } from '@/utils/formatSearch';
import { useNavigate, useLocation } from 'react-router-dom';

const initialValues: LoginParams = {
  username: 'guest',
  password: 'guest',
};

const LoginPage: FC = () => {
  const { formatMessage } = useLocale();
  const { token } = antdTheme.useToken();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const onFinished = async (form: LoginParams) => {
    const res = await dispatch(loginAsync(form));

    if (!!res) {
      const search = formatSearch(location.search);
      const from = search.from || { pathname: '/' };
      navigate(from);
    }
  };

  return (
    <div className="login-page" style={{ backgroundColor: token.colorBgContainer }}>
      <Form<LoginParams>
        onFinish={onFinished}
        className="login-page-form"
        initialValues={initialValues}
      >
        <h2>REACT ANTD ADMIN</h2>
        <Form.Item
          name="username"
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'gloabal.tips.enterUsernameMessage',
              }),
            },
          ]}
        >
          <Input
            placeholder={formatMessage({
              id: 'gloabal.tips.username',
            })}
            autoComplete="username"
          />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'gloabal.tips.enterPasswordMessage',
              }),
            },
          ]}
        >
          <Input
            type="password"
            placeholder={formatMessage({
              id: 'gloabal.tips.password',
            })}
            autoComplete="current-password"
          />
        </Form.Item>
        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>
            <LocaleFormatter id="gloabal.tips.rememberUser" />
          </Checkbox>
        </Form.Item>
        <Form.Item>
          <Button htmlType="submit" type="primary" className="login-page-form_button">
            <LocaleFormatter id="gloabal.tips.login" />
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default LoginPage;
