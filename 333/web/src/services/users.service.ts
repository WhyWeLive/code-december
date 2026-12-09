import { api, type BaseServiceResponse } from "./base.service";

export type APIUserType = {
  id: number;
  title: string;
  email: string;
};

export const apiUsersPaginate = async (): Promise<
  BaseServiceResponse<APIUserType[]>
> => {
  const { data } = await api.get<BaseServiceResponse<APIUserType[]>>("/users");

  return data;
};
