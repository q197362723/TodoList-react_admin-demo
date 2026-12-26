import type { MenuChild } from '@/interface/layout/menu.interface';
import type { Device } from '@/interface/layout/index.interface';
import type { Role } from './login';

export type Locale = 'zh_CN' | 'en_US';
export interface UserState {
  username: string;
  menuList: MenuChild[];
  logged: boolean;
  role: Role;
  device: Device;
  collapsed: boolean;
  noticeCount: number;
  locale: Locale;
  newUser: boolean;
}
