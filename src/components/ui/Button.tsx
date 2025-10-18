import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  rounded?: boolean | string;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "sm",
  rounded = true,
  className,
  children,
  ...props
}) => {
  const getRoundedClass = () => {
    if (typeof rounded === "string") {
      return rounded;
    }
    return rounded ? "rounded-lg" : "";
  };

  const baseClasses = `inline-flex items-center justify-center ${getRoundedClass()} font-medium transition-colors focus:outline-none focus:ring-2  disabled:opacity-50 disabled:pointer-events-none cursor-pointer`;

  const variants = {
    primary: "bg-black text-white hover:bg-gray-800 focus:ring-gray-500",
    secondary:
      "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500",
    outline:
      "border-0 focus:border-0 focus:ring-0 text-black focus:outline-none outline-none",
    ghost: "text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
  };

  const sizes = {
    sm: "pl-[30px] pr-[20px] py-[12px] text-sm",
    md: "px-9 py-4 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
