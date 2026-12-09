import type { PropsWithChildren } from "react";

type ButtonComponentColorProps = "green" | "blue" | "red";
type ButtonComponentProps = {
  color: ButtonComponentColorProps;
  onClick: () => void;
};

const getColor = (color: ButtonComponentColorProps): string => {
  switch (color) {
    case "green":
      return "bg-green-500 hover:bg-green-500/80 text-white";
    case "blue":
      return "bg-blue-500 hover:bg-blue-500/80 text-white";
    case "red":
      return "bg-red-500 hover:bg-red-500/80 text-white";
  }
};

export const ButtonComponent = (
  props: PropsWithChildren<ButtonComponentProps>,
) => {
  return (
    <button
      className={`rounded-lg p-2 hover:cursor-pointer text-center font-semibold w-full ${getColor(props.color)}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
};
