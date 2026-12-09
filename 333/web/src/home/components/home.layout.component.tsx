import { Outlet } from "react-router";
import { HomeSidebarComponent } from "./home.sidebar.component";
import { CardComponent } from "../../components/card.component";

export const HomeLayoutComponent = () => {
  return (
    <div className="flex flex-row gap-2 m-4">
      <div className="w-1/5">
        <HomeSidebarComponent />
      </div>

      <CardComponent className={"w-4/5"}>
        <Outlet />
      </CardComponent>
    </div>
  );
};
