export interface BookFormData {
  title: string;
  subtitle: string | null; 
  publisher: string;
  publicationYear: number;
  edition: string;
  language: string;
  description: string;
  cover_image_url: string;
}

export interface BookType extends BookFormData{
  id: string;
  type: string;
  isFavorite?: boolean;
}

export type ApiResponseMessages = {
  readonly success: string;
  readonly error: string;
};