import type { PropsWithChildren } from "react";

export type CardComponentProps = {
  className?: string;
};

export const CardComponent = ({
  children,
  className,
}: PropsWithChildren<CardComponentProps>) => (
  <div className={`${className} bg-gray-100 rounded-lg p-2`}>{children}</div>
);
