import type { FormObject } from "../../components/Form/modal";
import { BooksFormFields } from "../../utils/contant";
import type { ApiResponseMessages } from "../../utils/modals";

export const AddBookFormObject:FormObject = {
  heading: {
    type: 'displayText',
    text: 'Add Book',
    className:"text-center !text-2xl font-bold text-[#555] !mb-2",
    grid: { sm: 12, md: 12, lg: 12 },
  },
  ...BooksFormFields,
  submit: {
    type: 'button',
    label: 'Add Book',
    className: 'submit-button',
    grid: { sm: 12, md: 12, lg: 12 },
  },
};

export const ADD_BOOK_MESSAGES: ApiResponseMessages = {
  success: "Book Added Successfuly",
  error: "Book Not Added"
};