import type { FormObject } from "../../components/Form/modal";
import type { ApiResponseMessages } from "../../utils/modals";

export const loginFormTemplate:FormObject = {
  heading: {
    type: 'displayText',
    text: 'Login',
    className:"text-center !text-2xl font-bold text-[#555] !mb-2",
    grid: { xs: 12, sm:12, md: 12, lg: 12 },
  },
  email: {
    type: 'text',
    inputType: 'text',
    label: 'Email',
    validation: {
      required: true,
      pattern: {value:/^\S+@\S+$/, message: "Invalid email address"},
    },
    grid: { xs: 12, sm:12, md: 12, lg: 12 },
    readOnly: false,
    visibleRoles: ["*"],
  },
  password: {
    type: 'text',
    inputType: 'password',
    label: 'Password',
    validation: {
      required:true,
      minLength:{value:6, message: "Min 6 digit reqierd"}
    },
    grid: { xs: 12, sm:12, md: 12, lg: 12 },
    readOnly: false,
    visibleRoles: ["*"],
  },
  submit: {
    type: 'button',
    label: 'Login',
    grid: { xs: 12, sm:12, md: 12, lg: 12 },
    className: 'submit-btn',
    visibleRoles: ["*"],
  },
};

export const AUTH_MESSAGES: ApiResponseMessages = {
  success: "Login successful",
  error: "Incorrect username or password"
};