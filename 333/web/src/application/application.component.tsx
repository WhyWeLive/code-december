import { StrictMode } from "react";
import { AuthLoginCompontent } from "../auth/auth.login.compontent";
import { BrowserRouter, Route, Routes } from "react-router";
import { ApplicationHomeComponent } from "./application.home.component";
import { AuthRegisterComponent } from "../auth/auth.register.compontent";
import { HomeRootComponent } from "../home/root/home.root.component";
import { ApplicationRootProvider } from "./application.root.context";
import { HomeLayoutComponent } from "../home/components/home.layout.component";
import { HomeUsersComponent } from "../home/users/home.users.components";

export const ApplicationComponent = () => {
  return (
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ApplicationRootProvider>
          <Routes>
            <Route path="/" element={<ApplicationHomeComponent />} />
            <Route path="/auth" element={<AuthLoginCompontent />} />
            <Route path="/register" element={<AuthRegisterComponent />} />

            <Route path="/home" element={<HomeLayoutComponent />}>
              <Route index element={<HomeRootComponent />} />
              <Route path="users" element={<HomeUsersComponent />} />
            </Route>
          </Routes>
        </ApplicationRootProvider>
      </BrowserRouter>
    </StrictMode>
  );
};
