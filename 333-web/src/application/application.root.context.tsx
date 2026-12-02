import { createContext, useContext, useState, type PropsWithChildren } from "react";

type ApplicationRootContextType = {
  token?: string | undefined;
};

export const ApplicationRootContext = createContext<ApplicationRootContextType>(
  {},
);

export const ApplicationRootProvider = ({ children }: PropsWithChildren) => {
  const [token] = useState<string | undefined>(undefined);

  return (
    <ApplicationRootContext.Provider value={{ token }}>
      {children}
    </ApplicationRootContext.Provider>
  );
};

export const useApplication = () => useContext(ApplicationRootContext);
