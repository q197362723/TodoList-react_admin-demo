import { useIntl, FormattedMessage } from 'react-intl'; // React生态最常用i18n库，负责多语言文案切换\日期\数字格式化等
import type { FC } from 'react';
import type { MessageDescriptor } from 'react-intl';
import en_US from './en-US';
import zh_CN from './zh-CN';

export const localeConfig = {
  en_US,
  zh_CN,
};

type Id = keyof typeof en_US; //id 只能是英文字典里面的key

interface Props extends MessageDescriptor {
  id: Id; //id 只能是英文字典里面的key
}

export const LocaleFormatter: FC<Props> = ({ ...props }) => {
  const notChildProps = { ...props, children: undefined };

  return <FormattedMessage {...notChildProps} id={props.id} />;
};

export const useLocale = () => {
  const { formatMessage, ...rest } = useIntl();
  return {
    ...rest,
    formatMessage,
  };
};
