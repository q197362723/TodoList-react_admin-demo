import axios from 'axios';

import type { Method, AxiosRequestConfig } from 'axios';

import store from '@/stores';
import { message as $message } from 'antd';

import { setGlobalState } from '@/stores/global.store';

const axiosInstance = axios.create({
  timeout: 6000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    store.dispatch(
      setGlobalState({
        loading: true,
      })
    );
    return config;
  },
  (error) => {
    store.dispatch(
      setGlobalState({
        loading: false,
      })
    );
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (config) => {
    store.dispatch(
      setGlobalState({
        loading: false,
      })
    );
    if (config?.data?.message) {
    }
    return config?.data;
  },
  (error) => {
    store.dispatch(
      setGlobalState({
        loading: false,
      })
    );

    let errorMessage = '系统异常';

    if (error?.message?.includes('Network Error')) {
      errorMessage = '网络异常,请检查您的网络';
    }
    console.dir(error);
    error.message && $message.error(errorMessage);

    return {
      status: false,
      message: errorMessage,
      result: null,
    };
  }
);

export type Response<T = any> = {
  status: boolean;
  message: string;
  result: T;
};

export type MyResponse<T = any> = Promise<Response<T>>;

export const request = <T = any>(
  method: Lowercase<Method>,
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): MyResponse<T> => {
  const prefix = '';
  url = prefix + url;
  if (method === 'post') {
    return axiosInstance.post(url, data, config);
  } else {
    return axiosInstance.get(url, {
      params: data,
      ...config,
    });
  }
};
