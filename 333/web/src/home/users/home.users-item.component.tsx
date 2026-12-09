import type { APIUserType } from "../../services/users.service";

export type HomeUsersItemProps = {
  item: APIUserType;
};

export const HomeUsersItemComponent = (props: HomeUsersItemProps) => (
  <div className="flex flex-row gap-2">
    <span>ID: {props.item.id}</span>

    <div className="flex flex-col gap-1">
      <span>Имя: {props.item.title}</span>
      <span>Почта: {props.item.email}</span>
    </div>
  </div>
);
