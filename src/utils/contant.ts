import type { FormObject } from "../components/Form/modal";

export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  ALL: "*"
} as const;

export const BooksFormFields:FormObject = {
  title: {
    type: 'text',
    label: 'Title',
    validation: {
      required: 'Title is required',
      maxLength: { value: 255, message: 'Maximum 255 characters allowed' },
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  subtitle: {
    type: 'text',
    label: 'Subtitle',
    validation: {
      maxLength: { value: 255, message: 'Maximum 255 characters allowed' },
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  publisher: {
    type: 'text',
    label: 'Publisher',
    validation: {
      required: 'Publisher is required',
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  publicationYear: {
    type: 'number',
    label: 'Publication Year',
    validation: {
      required: 'Publication year is required',
      min: { value: 1000, message: 'Enter a valid year' },
      max: { value: new Date().getFullYear(), message: 'Year cannot be in the future' },
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  edition: {
    type: 'text',
    label: 'Edition',
    validation: {
      maxLength: { value: 100, message: 'Maximum 100 characters allowed' },
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  language: {
    type: 'text',
    label: 'Language',
    validation: {
      required: 'Language is required',
    },
    grid: { sm: 12, md: 6, lg: 6 },
  },
  description: {
    type: 'text',
    label: 'Description',
    validation: {
      maxLength: { value: 1000, message: 'Maximum 1000 characters allowed' },
    },
    grid: { sm: 12, md: 12, lg: 12 },
  },
  cover_image_url: {
    type: 'text',
    label: 'Cover Image URL',
    validation: {
      required: 'Cover Image URL required',
    },
    grid: { sm: 12, md: 12, lg: 12 },
  },
}