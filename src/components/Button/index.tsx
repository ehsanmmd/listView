import type { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  onClick?: () => void;
  className?: string;
  submit?: boolean;
}

const Button = ({ onClick, className, children, submit }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg cursor-pointer border border-gray-400 bg-gray-100 hover:bg-gray-200 transition-all duration-300 text-gray-700 ${className}`}
      type={submit ? "submit" : "button"}
    >
      {children}
    </button>
  );
};

export default Button;
