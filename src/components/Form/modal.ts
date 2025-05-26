export interface FieldValidation {
  required?: boolean | string;
  maxLength?: { value: number; message: string };
  minLength?: { value: number; message: string };
  pattern?: { value: RegExp; message: string };
  min?: { value: number; message: string };
  max?: { value: number; message: string };
  fileTypes?: string[];
}

export interface FieldConfig {
  type: string;
  inputType?: string;
  label?: string;
  validation?: FieldValidation;
  className?: string;
  grid?: { xs?:number; sm?: number; md?: number; lg?: number };
  visibleRoles?: string[];
  readOnly?: boolean;
  options?: { label: string; value: string }[];
  text?: string;
}

export type FormObject = Record<string, FieldConfig>;

export interface CustomFormProps {
  formObject: FormObject;
  useFormInstance: any;
  currentRole: string;
  onSubmit: (data: any) => void;
}

