// src/utils/toastUtils.ts
import { toast, type ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { defaultToastOptions, TOAST_TYPE, type ToastType } from "./constant";

export const showToast = (
  message: string,
  type: (typeof TOAST_TYPE)[ToastType] = TOAST_TYPE.DEFAULT,
  options?: ToastOptions
) => {
  const toastOptions = { ...defaultToastOptions, ...options };

  switch (type) {
    case TOAST_TYPE.SUCCESS:
      toast.success(message, toastOptions);
      break;
    case TOAST_TYPE.ERROR:
      toast.error(message, toastOptions);
      break;
    case TOAST_TYPE.INFO:
      toast.info(message, toastOptions);
      break;
    case TOAST_TYPE.WARNING:
      toast.warning(message, toastOptions);
      break;
    default:
      toast(message, toastOptions);
      break;
  }
};
