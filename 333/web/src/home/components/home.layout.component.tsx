import { Outlet } from "react-router";
import { HomeSidebarComponent } from "./home.sidebar.component";

export const HomeLayoutComponent = () => {
  return (
    <div className="flex flex-row gap-8 m-8">
      <div className="w-1/5 bg-gray-200 rounded-lg p-4">
        <HomeSidebarComponent/>
      </div>

      <div className="w-4/5 bg-gray-200 rounded-lg p-4">
        <Outlet />
      </div>
    </div>
  );
};
