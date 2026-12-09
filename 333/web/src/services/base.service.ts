import axios from "axios";

export const api = axios.create({
  baseURL:
    "https://gigaide-bb13fd58-bbc4-41e9-9f6e-7a1f3ae637ae.containerapps.ru/proxy/3001/api/",

  headers: {
    "Content-Type": "application/json",
  },
});

export const apiSetToken = (token: string | undefined): void => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
};

api.interceptors.response.use(
  (response) => response,

  (error) => ({
    data: {
      success: false,
      error: error?.response?.data?.error ?? `Ошибка соединения с сервером: `,
    },
  }),
);

export type BaseServiceResponse<T> =
  | BaseServiceSuccessResponse<T>
  | BaseServiceFailedResponse;

export type BaseServiceSuccessResponse<T> = {
  success: true;
  data: T;
};

export type BaseServiceFailedResponse = {
  success: false;
  error: string;
};
