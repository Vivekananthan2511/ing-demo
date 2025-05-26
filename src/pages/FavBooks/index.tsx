import { Grid } from "@mui/material";
import CustomLoader from "../../sharedComponent/CustomLoader";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import type { DashboardState } from "../../redux/dashboard/modals";
import type { BookType } from "../../utils/modals";
import { api } from "../../api/api";
import { END_POINTS } from "../../api/endpoint";
import {
  getBooksFailure,
  getBooksStart,
  getBooksSuccess,
} from "../../redux/dashboard/dashboardSlice";
import { showToast } from "../../components/Toast";
import { TOAST_TYPE } from "../../components/Toast/constant";
import { GET_BOOKS_MESSAGES } from "../Home/constant";
import { useEffect } from "react";
import BookComponent from "../Home/component/BookComponent";

const FavBooks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, books }: DashboardState = useSelector(
    (state: RootState) => state.dashboard
  );

  useEffect(() => {
    dispatch(getBooksSuccess([]));
    getFavBooks();
  }, []);

  const getFavBooks = async () => {
    try {
      dispatch(getBooksStart());
      const response: BookType[] = await api.get(END_POINTS.FAV_BOOKS.url);
      if (response.length) {
        const booksInformation: BookType[] = response.map((book) => ({
          ...book,
          isFavorite: true,
        }));
        dispatch(getBooksSuccess(booksInformation));
      } else {
        showToast(GET_BOOKS_MESSAGES.error, TOAST_TYPE.ERROR);
        dispatch(getBooksFailure(GET_BOOKS_MESSAGES.error));
      }
    } catch (e) {
      showToast(e as string, TOAST_TYPE.ERROR);
      dispatch(getBooksFailure(e as string));
    }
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

  return (
    <Grid container>
      {loading && <CustomLoader />}
      <Grid size={{ xs: 12 }}>
        <Grid container spacing={2}>
          {(books || []).map((item, index) => (
            <BookComponent
              book={item}
              key={index}
              handleEditBook={() => {}}
              isHomePage={true}
              handleFavChanges={handleFavChanges}
              deleteBooks={()=>{}}
            />
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default FavBooks;
