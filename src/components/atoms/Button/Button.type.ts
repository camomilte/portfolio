import type { ReactNode } from "react";

export interface BaseButtonProps {
  children: ReactNode;
  isDisabled?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
}

export interface CustomButtonProps extends BaseButtonProps {
  theme?: "primary" | "secondary" | "outlined";
  size?: "small" | "medium" | "large";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  fullWidth?: boolean;
}