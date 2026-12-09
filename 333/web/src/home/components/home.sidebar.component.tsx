import { NavLink } from "react-router";
import { useApplication } from "../../application/application.root.context";
import { ButtonComponent } from "../../components/button.component";
import { CardComponent } from "../../components/card.component";
import { NavLinkComponent } from "../../components/nav-link.component";

export const HomeSidebarComponent = () => {
  const { user, logout } = useApplication();

  return (
    <div className="flex flex-col gap-2">
      <CardComponent className="flex flex-col gap-2">
        <div className="flex flex-col gap-2">
          <span className="font-bold text-xl">
            {user?.title ?? "Данные не загружены"}
          </span>
          <span className="text-gray-400">
            {user?.email ?? "Данные не загружены"}
          </span>
        </div>

        <ButtonComponent color="red" onClick={logout}>
          Выйти
        </ButtonComponent>
      </CardComponent>

      <CardComponent className="flex flex-col gap-2">
        <NavLinkComponent to={"/home/"} color="blue">Главная</NavLinkComponent>
        <NavLinkComponent to={"/home/users"} color="blue">Пользователи</NavLinkComponent>
      </CardComponent>
    </div>
  );
};
