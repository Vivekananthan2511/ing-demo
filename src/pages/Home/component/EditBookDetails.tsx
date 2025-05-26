import { Box } from "@mui/material";
import { useForm } from "react-hook-form";
import type { AppDispatch } from "../../../store";
import { useDispatch } from "react-redux";
import CustomForm from "../../../components/Form";
import { EditBookFormObject } from "../constant";
import { showToast } from "../../../components/Toast";
import { TOAST_TYPE } from "../../../components/Toast/constant";
import { END_POINTS } from "../../../api/endpoint";
import { api } from "../../../api/api";
import { setLoader } from "../../../redux/dashboard/dashboardSlice";
import type { BookFormData, BookType } from "../../../utils/modals";

const EditBookDetails = ({
  book,
  getBooks,
  handleModalPopUpClose,
}: {
  book: BookType;
  getBooks: () => void;
  handleModalPopUpClose: () => void;
}) => {
  
  const form: any = useForm({
    defaultValues: book
  });
  const dispatch = useDispatch<AppDispatch>();
  const {
    formState: { error },
  } = form;

  const handleSubmit = (data: BookFormData) => {
    if (!error) editBook(data);
  };

  const editBook = async (data: BookFormData) => {
    try {
      dispatch(setLoader(true));
      const response = await api.put(`${END_POINTS.EDIT_BOOK.url}/${book.id}`, data);
      showToast("Updated Sucessfully", TOAST_TYPE.SUCCESS);
      handleModalPopUpClose();
      getBooks();
    } catch (error) {
      showToast(error as string, TOAST_TYPE.ERROR);
      dispatch(setLoader(false));
    }
  };

  return (
    <Box>
      <CustomForm
        useFormInstance={form}
        formObject={EditBookFormObject}
        onSubmit={handleSubmit}
        currentRole={"*"}
      />
    </Box>
  );
};

export default EditBookDetails;
