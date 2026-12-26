import type { FC } from 'react';
import { Result, Button } from 'antd';
import { useLocale } from '@/locales';
import { useNavigate } from 'react-router-dom';
const NotFoundPage: FC = () => {
  const { formatMessage } = useLocale();
  const navigate = useNavigate();
  return (
    <Result
      status="404"
      title="404"
      subTitle={formatMessage({ id: 'global.tip.notfound' })}
      extra={
        <Button type="primary" onClick={() => navigate('/')}>
          {formatMessage({ id: 'global.tip.backToHome' })}
        </Button>
      }
    ></Result>
  );
};

export default NotFoundPage;
