import React from "react";
import styles from "./Button.module.scss";
import clsx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "primary-blue"
    | "primary-green"
    | "primary-yellow"
    | "primary-white"
    | "outline"
    | "outline-blue"
    | "outline-green"
    | "outline-white"
    | "none";
  radius?: "sm" | "md" | "lg" | "full";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  padding?: "padding-sm" | "padding-lg" | "padding-ulg";
};

export const Button = ({
  children,
  variant = "primary",
  radius = "full",
  onClick,
  type = "button",
  padding = "padding-lg",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={clsx(
        styles.button,
        styles[variant],
        styles[radius],
        styles[padding]
      )}
    >
      {children}
    </button>
  );
};
