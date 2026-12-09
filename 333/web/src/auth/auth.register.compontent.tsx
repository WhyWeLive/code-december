import { useState } from "react";
import { useApplication } from "../application/application.root.context";
import { ButtonComponent } from "../components/button.component";
import { InputComponent } from "../components/input.component";

export const AuthRegisterComponent = () => {
  const { isLoading, error, register } = useApplication();

  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onClick = async (): Promise<void> => {
    await register({ title, email, password });
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex flex-col bg-gray-100 p-4 rounded-lg gap-4 w-1/3">
        <span className="text-2xl font-semibold">Регистрация</span>

        <span>isLoading: {isLoading ? "Загрузка..." : "Ожидаем"}</span>
        <span>ERROR: {error}</span>

        <div className="flex flex-col gap-2">
          <InputComponent placeholder="Имя" onChange={setTitle} />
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
          Зарегистрироваться
        </ButtonComponent>
      </div>
    </div>
  );
};
