import { Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { END_POINTS } from "../../api/endpoint";
import { api } from "../../api/api";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import {
  getBooksFailure,
  getBooksStart,
  getBooksSuccess,
} from "../../redux/dashboard/dashboardSlice";
import { showToast } from "../../components/Toast";
import { TOAST_TYPE } from "../../components/Toast/constant";
import { EditFormDetails, GET_BOOKS_MESSAGES } from "./constant";
import BookComponent from "./component/BookComponent";
import ModalPopup from "../../components/Modal";
import EditBookDetails from "./component/EditBookDetails";
import type { BookType } from "../../utils/modals";
import CustomLoader from "../../sharedComponent/CustomLoader";
import type { DashboardState } from "../../redux/dashboard/modals";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBookItem, setCurrentBookItem] =
    useState<BookType>(EditFormDetails);
  const dispatch = useDispatch<AppDispatch>();
  const { loading, books }: DashboardState = useSelector(
    (state: RootState) => state.dashboard
  );

  useEffect(() => {
    dispatch(getBooksSuccess([]));
    getBooks();
  }, []);

  const getBooks = async () => {
    try {
      dispatch(getBooksStart());
      const response = await api.get(END_POINTS.GET_BOOKS.url);
      if (response.length) {
        dispatch(getBooksSuccess(response));
        getFavBooks(response);
      } else {
        dispatch(getBooksFailure(GET_BOOKS_MESSAGES.error));
        showToast(GET_BOOKS_MESSAGES.error, TOAST_TYPE.ERROR);
      }
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
      dispatch(getBooksFailure(e as string));
    }
  };

  const getFavBooks = async (booksList?: BookType[]) => {
    try {
      const response: BookType[] = await api.get(END_POINTS.FAV_BOOKS.url);
      const favBooksIds = new Set(response.map((fav) => fav.id));
      const booksInformation: BookType[] = (booksList ?? books).map((book) => ({
        ...book,
        isFavorite: favBooksIds.has(book.id),
      }));
      dispatch(getBooksSuccess(booksInformation));
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
      dispatch(getBooksFailure(e as string));
    }
  };

  const handleModalPopUpClose = () => setIsModalOpen(false);

  const handleEditBook = (item: BookType) => {
    setCurrentBookItem(item);
    setIsModalOpen(true);
  };

  const handleFavChanges = (type: string, item: BookType) => {
    if (type === "ADD") addFavBook(item);
    else removeFavBooks(item);
  };

  const addFavBook = async (item: BookType) => {
    try {
      dispatch(getBooksStart());
      const response: BookType[] = await api.post(
        END_POINTS.FAV_BOOKS.url,
        item
      );
      getFavBooks();
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
    }
  };

  const removeFavBooks = async (item: BookType) => {
    try {
      dispatch(getBooksStart());
      const response: BookType[] = await api.delete(
        `${END_POINTS.FAV_BOOKS.url}/${item.id}`
      );
      getFavBooks();
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
    }
  };

  const deleteBooks = async (item: BookType) => {
    try {
      dispatch(getBooksStart());
      const response: BookType[] = await api.delete(
        `${END_POINTS.GET_BOOKS.url}/${item.id}`
      );
      getBooks();
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
    }
  };

  return (
    <Grid container>
      {loading && <CustomLoader />}
      <Grid size={{ xs: 12 }}>
        <Grid container spacing={2}>
          {(books || []).map((item, index) => (
            <BookComponent
              book={item}
              key={index}
              handleEditBook={handleEditBook}
              isHomePage={true}
              handleFavChanges={handleFavChanges}
              deleteBooks={deleteBooks}
            />
          ))}
        </Grid>
      </Grid>
      {
        <ModalPopup
          open={isModalOpen}
          onClose={handleModalPopUpClose}
          maxWidth="md"
          fullWidth
        >
          <EditBookDetails
            book={currentBookItem}
            getBooks={getBooks}
            handleModalPopUpClose={handleModalPopUpClose}
          />
        </ModalPopup>
      }
    </Grid>
  );
};

export default Home;
