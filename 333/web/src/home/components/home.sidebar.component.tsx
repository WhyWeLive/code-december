import { NavLink } from "react-router";
import { useApplication } from "../../application/application.root.context";
import { ButtonComponent } from "../../components/button.component";

export const HomeSidebarComponent = () => {
  const { user, logout } = useApplication();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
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
      </div>

      <div className="flex flex-col gap-2">
        <NavLink to={"/home/"}>Главная</NavLink>
        <NavLink to={"/home/users"}>Пользователи</NavLink>
      </div>
    </div>
  );
};
