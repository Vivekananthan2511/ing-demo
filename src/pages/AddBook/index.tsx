import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import type { AddBookState } from "../../redux/addBook/modals";
import { useForm } from "react-hook-form";
import { addBookFailure, addBookStart } from "../../redux/addBook/addBookSlice";
import { api } from "../../api/api";
import { END_POINTS } from "../../api/endpoint";
import { showToast } from "../../components/Toast";
import { TOAST_TYPE } from "../../components/Toast/constant";
import { ADD_BOOK_MESSAGES } from "./constant";
import AddBookForm from "./components/AddBookForm";
import type { BookFormData } from "../../utils/modals";
import CustomLoader from "../../sharedComponent/CustomLoader";

const AddBook = () => {
  const form: any = useForm();
  const dispatch = useDispatch<AppDispatch>();
  const { loading }: AddBookState = useSelector(
    (state: RootState) => state.addBook
  );
  const {
    formState: { error },
  } = form;

  const handleSubmit = (data: BookFormData) => {
    if (!error) addBook(data);
  };

  const addBook = async (data: BookFormData) => {
    try {
      dispatch(addBookStart());
      const response = await api.post(END_POINTS.ADD_BOOK.url, data);
      if (response) {
        showToast(ADD_BOOK_MESSAGES.success, TOAST_TYPE.SUCCESS);
      }
    } catch (error) {
      showToast(error as string, TOAST_TYPE.ERROR);
      dispatch(addBookFailure(error as string));
    }
  };

  return (
    <>
      {loading && <CustomLoader />}
      <AddBookForm form={form} handleSubmit={handleSubmit} />
    </>
  );
};

export default AddBook;
