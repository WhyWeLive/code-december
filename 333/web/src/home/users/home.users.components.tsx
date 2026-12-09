import { useEffect, useState } from "react";
import {
  apiUsersPaginate,
  type APIUserType,
} from "../../services/users.service";
import { HomeUsersItemComponent } from "./home.users-item.component";

export const HomeUsersComponent = () => {
  const [users, setUsers] = useState<APIUserType[]>([]);

  const load = () => {
    apiUsersPaginate().then((response) => {
      if (!response.success) {
        console.log(response.error);
        return;
      }

      setUsers(response.data);
    });
  };

  useEffect(() => load(), []);

  if (users.length === 0) {
    return (
      <div className="flex flex-col w-full h-full items-center justify-center">
        Пользователей нет :(
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-gray-500/90 font-semibold">Пользователи</h1>

      <div className="flex flex-col gap-2 divide-y divide-blue-500">
        {users.map((value) => (
          <HomeUsersItemComponent key={value.id} item={value} />
        ))}
      </div>
    </div>
  );
};
