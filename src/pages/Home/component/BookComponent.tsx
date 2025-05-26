import { Box, Grid, Typography } from "@mui/material";
import {
  EditNoteTwoToneIcon,
  DeleteOutlineIcon,
  ImageNotAvailable,
  FavoriteIcon,
  FavoriteBorderIcon,
} from "../../../assets";
import type { BookType } from "../../../utils/modals";

const BookComponent = ({
  book,
  key,
  handleEditBook,
  isHomePage,
  handleFavChanges,
  deleteBooks
}: {
  book: BookType;
  key: number;
  handleEditBook: (book: BookType) => void;
  isHomePage: boolean;
  handleFavChanges: (item: string, book: BookType) => void;
  deleteBooks: (book: BookType) => void;
}) => {
  return (
    <Grid
      size={{ xs: 12, sm: 4, md: 3 , lg: 2 }}
      key={key}
      className="border border-solid border-[#ddd] rounded-[5px] bg-[#f1f1f1] p-3"
    >
      <Box className="max-h-[200px] min-h-[200px] overflow-hidden">
        <img
          className="size-full object-cover overflow-hidden"
          src={book?.cover_image_url ?? ImageNotAvailable}
          alt="image not available"
        />
      </Box>

      <Typography
        className="font-semibold text-[#000] overflow-hidden text-ellipsis line-clamp-1 !text-sm !mt-3 !mb-2"
        title={book?.title}
      >
        {book?.title}
      </Typography>

      <Box className={"flex items-center justify-between"}>
        {isHomePage && (
          <EditNoteTwoToneIcon
            className="cursor-pointer text-[#079e0b8c]"
            onClick={() => handleEditBook(book)}
          />
        )}
        {book.isFavorite ? (
          <FavoriteIcon
            className="cursor-pointer text-[#fc8686c2]"
            onClick={() => handleFavChanges("DELETE", book)}
          />
        ) : (
          <FavoriteBorderIcon
            className="cursor-pointer text-[#fc8686c2]"
            onClick={() => handleFavChanges("ADD", book)}
          />
        )}
        {isHomePage && (
          <DeleteOutlineIcon 
            className="cursor-pointer text-[#ff61009c]" 
            onClick={()=>{deleteBooks(book)}}
            />
        )}
      </Box>
    </Grid>
  );
};

export default BookComponent;
