import type { FormObject } from "../../components/Form/modal";
import { BooksFormFields } from "../../utils/contant";
import type { ApiResponseMessages, BookType } from "../../utils/modals";

export const GET_BOOKS_MESSAGES: ApiResponseMessages = {
  success: "Books Fetched successfully",
  error: "Books not availaable please add the books"
};

export const Edit_BOOK_MESSAGES: ApiResponseMessages = {
  success: "Book Information Updated Successfuly",
  error: "Book Information Not Updated Added"
};

export const EditBookFormObject:FormObject = {
  heading: {
    type: 'displayText',
    text: 'Edit Book',
    className:"text-center !text-2xl font-bold text-[#555] !mb-2",
    grid: { sm: 12, md: 12, lg: 12 },
  },
  ...BooksFormFields,
  submit: {
    type: 'button',
    label: 'Update Book',
    className: 'submit-button',
    grid: { sm: 12, md: 12, lg: 12 },
  },
};

export const EditFormDetails:BookType = {
   title: "",
   subtitle: "",
   publisher: "",
   publicationYear: 2025,
   edition: "",
   language: "",
   description: "",
   cover_image_url: "",
   type:"",
   id: "",
}