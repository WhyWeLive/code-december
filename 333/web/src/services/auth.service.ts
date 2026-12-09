import { api, type BaseServiceResponse } from "./base.service";

export type AuthServiceRegisterRequest = {
  title: string;
  email: string;
  password: string;
};

export type AuthServiceAuthRequest = {
  email: string;
  password: string;
};

export type AuthServiceTokenResponse = {
  token: string;
};

export type AuthServiceUserResponse = {
  id: number;
  title: string;
  email: string;
};

export const apiRegister = async (
  body: AuthServiceRegisterRequest,
): Promise<BaseServiceResponse<AuthServiceTokenResponse>> => {
  const response = await api.post<
    BaseServiceResponse<AuthServiceTokenResponse>
  >(`/auth/register`, body);

  return response.data;
};

export const apiAuth = async (
  body: AuthServiceAuthRequest,
): Promise<BaseServiceResponse<AuthServiceTokenResponse>> => {
  const { data } = await api.post<
    BaseServiceResponse<AuthServiceTokenResponse>
  >(`/auth/auth`, body);

  return data;
};

export const apiME = async (): Promise<
  BaseServiceResponse<AuthServiceUserResponse>
> => {
  const { data } =
    await api.get<BaseServiceResponse<AuthServiceUserResponse>>("/auth/me");

  return data;
};
