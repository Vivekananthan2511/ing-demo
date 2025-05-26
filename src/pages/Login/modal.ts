
export interface CustomFormProps {
  form: any;
  handleSubmit: (data: any) => void;
}

export interface LoginFormData {
  email: string,
  password:string
}

export interface AuthSuccessResponse {
    id: string; 
    email: string; 
    token: string;
    role: string;
}