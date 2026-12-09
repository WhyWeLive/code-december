import axios from "axios";

export const api = axios.create({
  baseURL: "https://p8082-c95d-97f0.kitties.dev/api",
});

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
