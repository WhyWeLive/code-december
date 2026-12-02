import { ButtonComponent } from "../components/button.component";
import { InputComponent } from "../components/input.component";

export const AuthRegisterComponent = () => {
  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex flex-col bg-gray-100 p-4 rounded-lg gap-4 w-1/3">
        <span className="text-2xl font-semibold">Регистрация</span>

        <div className="flex flex-col gap-2">
          <InputComponent placeholder="Имя" onChange={() => {}} />
          <InputComponent
            placeholder="Почта"
            type="email"
            onChange={() => {}}
          />
          <InputComponent
            placeholder="Пароль"
            type="password"
            onChange={() => {}}
          />
        </div>

        <ButtonComponent color="green" onClick={() => {}}>
          Зарегистрироваться
        </ButtonComponent>
      </div>
    </div>
  );
};
