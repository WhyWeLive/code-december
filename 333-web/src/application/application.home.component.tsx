import { NavLinkComponent } from "../components/nav-link.component";

export const ApplicationHomeComponent = () => {
  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex flex-col bg-gray-100 p-4 rounded-lg gap-2 w-1/3">
        <span className="text-2xl font-semibold">Главный экран</span>
        <span className="text-gray-500 text-sm">Это какой то крутой текст про крутой экран авторизации, он очень важен :)</span>

        <div className="flex flex-row gap-2 w-full mt-6">
          <NavLinkComponent color="green" to="/register">
            Регистрация
          </NavLinkComponent>

          <NavLinkComponent color="blue" to="/auth">
            Авторизация
          </NavLinkComponent>
        </div>
      </div>
    </div>
  );
};
