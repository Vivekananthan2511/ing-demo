import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import type { ModalPopupProps } from "./modal";
import { CloseIcon } from "../../assets";

const ModalPopup = ({
  open,
  onClose,
  children,
  titleConfig,
  contentClassName,
  actionsConfig,
  maxWidth = "sm",
  fullWidth = true,
}: ModalPopupProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
    >
      {titleConfig?.text && (
        <DialogTitle className={titleConfig.className}>
          {titleConfig.text}
          <IconButton
            aria-label="close"
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent className={contentClassName}>
        {children}
      </DialogContent>
      {actionsConfig?.buttons?.length && (
        <DialogActions className={actionsConfig.containerClassName}>
          {actionsConfig.buttons.map((btn, idx) => (
            <Button
              key={idx}
              onClick={btn.onClick}
              variant={btn.variant}
              className={btn.className}
            >
              {btn.label}
            </Button>
          ))}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default ModalPopup;
