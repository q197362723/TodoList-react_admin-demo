import './index.less';
import manianImage from '@/assets/images/manian.png';
import { Select, Form, Input, Button } from 'antd';
import { useState } from 'react';
// import { message } from 'antd';
const LockIcon = () => (
  <svg
    viewBox="0 0 1024 1024"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M832 464h-68V240c0-70.7-57.3-128-128-128H388c-70.7 0-128 57.3-128 128v224h-68c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V496c0-17.7-14.3-32-32-32zM332 240c0-30.9 25.1-56 56-56h248c30.9 0 56 25.1 56 56v224H332V240zm460 600H232V536h560v304z" />
    <path d="M484 701v53c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-53a48.01 48.01 0 1 0-56 0z" />
  </svg>
);
const UserIcon = () => (
  <svg
    viewBox="0 0 1024 1024"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M858.5 763.6a374 374 0 0 0-80.6-119.5 375.63 375.63 0 0 0-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 0 0-80.6 119.5A371.7 371.7 0 0 0 136 901.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 0 0 8-8.2c-1-47.8-10.9-94.3-29.5-138.2z" />
  </svg>
);
type lang = 'zh' | 'en';

const Login = () => {
  const [lang, setLang] = useState<lang>('zh');
  const onFinish = (values: any) => {
    console.log(values);
  };
  // const [messageApi, contextHolder] = message.useMessage();
  return (
    <div className="login-page">
      {/* {contextHolder} */}
      <div className="login-container">
        <div
          className="login-left"
          style={{ backgroundImage: `url(${manianImage})` }}
        ></div>
        <div className="login-right">
          <div className="login-card__header">
            <span className="login-card__title">用户登录</span>
            <Select
              className="login-card__lang"
              value={lang}
              onChange={setLang}
              variant="borderless"
              popupMatchSelectWidth={true}
              style={{ height: 24, marginLeft: 12 }}
              options={[
                { value: 'zh', label: '中文' },
                { value: 'en', label: 'English' },
              ]}
            />
          </div>
          <Form<{ account: string; password: string }>
            className="login-car__form"
            onFinish={onFinish}
            size="large"
          >
            {/* 账号 */}
            <Form.Item
              name="account"
              rules={[{ required: true, message: '请输入账号' }]}
            >
              <Input
                prefix={<UserIcon />}
                placeholder="请输入您的账号"
                style={{ height: 32 }}
              />
            </Form.Item>
            {/* 密码 */}
            <Form.Item
              name="password"
              rules={[{ required: true, message: '请输入密码' }]}
            >
              <Input.Password
                prefix={<LockIcon />}
                placeholder="请输入您的密码"
                visibilityToggle={false}
                style={{ height: 32 }}
              />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={false}
                style={{ height: 32 }}
              >
                登录
              </Button>
            </Form.Item>
          </Form>
          <div className="login-card__version">ver:3.0</div>
        </div>
      </div>
    </div>
  );
};

export default Login;
