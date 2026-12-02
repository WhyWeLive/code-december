import type { PropsWithChildren } from "react";

type InputComponentProps = {
  type?: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export const InputComponent = (
  props: PropsWithChildren<InputComponentProps>,
) => {
  return (
    <input
      className="bg-gray-200 p-2 rounded-lg"
      placeholder={props.placeholder}
      type={props.type}
      onChange={(event) => props.onChange(event.target.value)}
    />
  );
};
