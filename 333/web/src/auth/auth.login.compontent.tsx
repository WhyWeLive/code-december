import { useState } from "react";
import { ButtonComponent } from "../components/button.component";
import { InputComponent } from "../components/input.component";
import { useApplication } from "../application/application.root.context";

export const AuthLoginCompontent = () => {
  const { isLoading, error, auth } = useApplication();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onClick = async (): Promise<void> => {
    await auth({ email, password });
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex flex-col bg-gray-100 p-4 rounded-lg gap-4 w-1/3">
        <span className="text-2xl font-semibold">Авторизация</span>

        <span>isLoading: {isLoading ? "Загрузка..." : "Ожидаем"}</span>
        <span>ERROR: {error}</span>

        <div className="flex flex-col gap-2">
          <InputComponent
            placeholder="Почта"
            type="email"
            onChange={setEmail}
          />
          <InputComponent
            placeholder="Пароль"
            type="password"
            onChange={setPassword}
          />
        </div>

        <ButtonComponent color="green" onClick={onClick}>
          Авторизоваться
        </ButtonComponent>
      </div>
    </div>
  );
};
