import type { PropsWithChildren } from "react";
import { Link } from "react-router";

type NavLinkComponentColorProps = "green" | "blue";

type NavLinkComponentProps = {
  to: string;
  color: NavLinkComponentColorProps;
};

const getColor = (color: NavLinkComponentColorProps): string => {
  switch (color) {
    case "green":
      return "bg-green-500 hover:bg-green-500/80 text-white";
    case "blue":
      return "bg-blue-500 hover:bg-blue-500/80 text-white";
  }
};

export const NavLinkComponent = (
  props: PropsWithChildren<NavLinkComponentProps>,
) => {
  return (
    <Link
      className={`rounded-lg p-2 hover:cursor-pointer text-center font-semibold w-full ${getColor(props.color)}`}
      to={props.to}
    >
      {props.children}
    </Link>
  );
};
