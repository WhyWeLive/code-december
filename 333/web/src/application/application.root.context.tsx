import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import {
  apiAuth,
  apiME,
  apiRegister,
  type AuthServiceAuthRequest,
  type AuthServiceRegisterRequest,
  type AuthServiceUserResponse,
} from "../services/auth.service";
import { useNavigate } from "react-router";
import { apiSetToken } from "../services/base.service";

type ApplicationRootContextType = {
  token?: string | undefined;
  user?: AuthServiceUserResponse | undefined;
  error?: string | undefined;

  auth: (data: AuthServiceAuthRequest) => Promise<void>;
  register: (data: AuthServiceRegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
};

export const ApplicationRootContext = createContext<ApplicationRootContextType>(
  {} as ApplicationRootContextType,
);

export const ApplicationRootProvider = ({ children }: PropsWithChildren) => {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [token, setToken] = useState<string | undefined>(undefined);
  const [user, setUser] = useState<AuthServiceUserResponse | undefined>(
    undefined,
  );
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const token = localStorage.getItem("AUTH_TOKEN");

    if (!token) {
      return;
    }

    apiSetToken(token);
    setToken(token);
  }, []);

  useEffect(() => {
    setIsLoading(true);

    if (!token) {
      navigate("/");
      setIsLoading(false);
      return;
    }

    apiSetToken(token);

    apiME().then((response) => {
      if (!response.success) {
        console.log(`[CONTEXT-ME] error: ${response.error}`);
        setToken(undefined);
        localStorage.removeItem("AUTH_TOKEN");
        navigate("/");
        setIsLoading(false);
        return;
      }

      setUser(response.data);
      console.log(
        `[CONTEXT-ME] success: ${JSON.stringify(response.data, null, 2)}`,
      );
      navigate("/home");
      setIsLoading(false);
    });
  }, [token]);

  const auth = async (data: AuthServiceAuthRequest): Promise<void> => {
    const response = await apiAuth(data);

    if (!response.success) {
      setError(response.error);
      console.log(`[CONTEXT-AUTH] error: ${response.error}`);
      return;
    }

    setError(undefined);
    setToken(response.data.token);
    localStorage.setItem("AUTH_TOKEN", response.data.token);
    console.log(`[CONTEXT-AUTH] success: ${response.data.token}`);
  };

  const register = async (data: AuthServiceRegisterRequest): Promise<void> => {
    const response = await apiRegister(data);

    if (!response.success) {
      setError(response.error);
      console.log(`[CONTEXT-REGISTER] error: ${response.error}`);
      return;
    }

    setError(undefined);
    setToken(response.data.token);
    localStorage.setItem("AUTH_TOKEN", response.data.token);
    console.log(`[CONTEXT-REGISTER] success: ${response.data.token}`);
  };

  const logout = async (): Promise<void> => {
    localStorage.removeItem("AUTH_TOKEN");
    setToken(undefined);
  };

  if (isLoading) {
    return (
      <div className="w-full h-full text-bold text-blue-500 items-center justify-center">
        LOADING...
      </div>
    );
  }

  return (
    <ApplicationRootContext.Provider
      value={{ token, user, error, auth, register, logout }}
    >
      {children}
    </ApplicationRootContext.Provider>
  );
};

export const useApplication = () => useContext(ApplicationRootContext);
