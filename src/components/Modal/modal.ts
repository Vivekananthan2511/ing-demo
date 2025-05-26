import type { ButtonProps } from "@mui/material";

export interface ModalPopupProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  children: React.ReactNode;
  titleConfig?: {
    text: string;
    className?: string;
  };
  contentClassName?: string;
  actionsConfig?: {
    containerClassName?: string;
    buttons?: {
      label: string;
      onClick: () => void;
      variant?: ButtonProps["variant"];
      className?: string;
    }[];
  };
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
}
