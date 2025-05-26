// CustomForm.tsx
import React, { useState } from "react";
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Controller } from "react-hook-form";
import { FIELD_TYPES } from "./contant";
import type { CustomFormProps, FieldConfig, FieldValidation } from "./modal";
import { VisibilityIcon, VisibilityOffIcon } from "../../assets";

const CustomForm = ({
  formObject,
  useFormInstance,
  currentRole,
  onSubmit,
}: CustomFormProps) => {
  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormInstance;

  const [showPassword, setShowPassword] = useState(false);

  const validateFile = (
    file: File,
    validation: FieldValidation
  ): string | true => {
    const allowedTypes = validation?.fileTypes;
    if (allowedTypes && file) {
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (!allowedTypes.includes(ext || "")) {
        return `Allowed file types: ${allowedTypes.join(", ")}`;
      }
    }
    return true;
  };

  const renderField = (fieldName: string, field: FieldConfig) => {
    
    const {
      type,
      inputType,
      validation = {},
      className,
      grid,
      visibleRoles,
      readOnly,
      options,
      text,
      label,
    } = field;

    if (visibleRoles && !visibleRoles.includes("*") && !visibleRoles.includes(currentRole)) return null;

    switch (type) {
      case FIELD_TYPES.DISPLAY_TEXT:
        return (
          <Grid size={grid} key={fieldName}>
            <Typography className={className}>{text}</Typography>
          </Grid>
        );

      case FIELD_TYPES.BUTTON:
        return (
          <Grid size={grid} key={fieldName}>
            <Button
              className={className}
              type="submit"
              variant="contained"
              fullWidth
            >
              {label || fieldName}
            </Button>
          </Grid>
        );

      case FIELD_TYPES.SELECT:
        return (
          <Grid size={grid} key={fieldName}>
            <Controller
              name={fieldName}
              control={control}
              rules={validation}
              render={({ field: controllerField }) => (
                <>
                  <TextField
                    select
                    label={label || fieldName}
                    {...controllerField}
                    fullWidth
                    className={className}
                    error={!!errors[fieldName]}
                    disabled={readOnly}
                  >
                    {options?.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </TextField>
                  {errors[fieldName]?.message && (
                    <Typography color="error" variant="caption">
                      {errors[fieldName].message.toString()}
                    </Typography>
                  )}
                </>
              )}
            />
          </Grid>
        );

      case FIELD_TYPES.CHECKBOX:
        return (
          <Grid size={grid} key={fieldName}>
            <Controller
              name={fieldName}
              control={control}
              rules={validation}
              render={({ field: controllerField }) => (
                <>
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...controllerField}
                        checked={!!controllerField.value}
                        disabled={readOnly}
                      />
                    }
                    label={label || fieldName}
                  />
                  {errors[fieldName]?.message && (
                    <Typography color="error" variant="caption">
                      {errors[fieldName].message.toString()}
                    </Typography>
                  )}
                </>
              )}
            />
          </Grid>
        );

      case FIELD_TYPES.FILE:
        return (
          <Grid size={grid} key={fieldName}>
            <input
              type="file"
              className={className}
              onChange={(e) => {
                const file = e.target.files?.[0];
                const result = file ? validateFile(file, validation) : true;

                if (result === true) {
                  clearErrors(fieldName);
                  setValue(fieldName, file);
                } else {
                  setError(fieldName, {
                    type: "manual",
                    message: result as string,
                  });
                }
              }}
            />
            {errors[fieldName]?.message && (
              <Typography color="error" variant="caption">
                {errors[fieldName].message.toString()}
              </Typography>
            )}
          </Grid>
        );

      case FIELD_TYPES.DATE:
        return (
          <Grid size={grid} key={fieldName}>
            <Controller
              name={fieldName}
              control={control}
              rules={validation}
              render={({ field: controllerField }) => (
                <>
                  <TextField
                    {...controllerField}
                    type="date"
                    label={label || fieldName}
                    fullWidth
                    className={className}
                    InputLabelProps={{ shrink: true }}
                    error={!!errors[fieldName]}
                    disabled={readOnly}
                  />
                  {errors[fieldName]?.message && (
                    <Typography color="error" variant="caption">
                      {errors[fieldName].message.toString()}
                    </Typography>
                  )}
                </>
              )}
            />
          </Grid>
        );

      case FIELD_TYPES.NUMBER:
      case FIELD_TYPES.PASSWORD:
      case FIELD_TYPES.TEXT:
      default:
        return (
          <Grid size={grid} key={fieldName}>
            <Controller
              name={fieldName}
              control={control}
              rules={validation}
              render={({ field: controllerField }) => (
                <>
                  <TextField
                    {...controllerField}
                    label={label || fieldName}
                    type={
                      inputType === FIELD_TYPES.PASSWORD
                        ? showPassword
                          ? "text"
                          : "password"
                        : inputType || type
                    }
                    fullWidth
                    className={className}
                    error={!!errors[fieldName]}
                    disabled={readOnly}
                    InputProps={
                      inputType === FIELD_TYPES.PASSWORD
                        ? {
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={() => setShowPassword(!showPassword)}
                                  edge="end"
                                >
                                  {showPassword ? (
                                    <VisibilityOffIcon />
                                  ) : (
                                    <VisibilityIcon />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }
                        : undefined
                    }
                  />
                  {errors[fieldName]?.message && (
                    <Typography color="error" variant="caption">
                      {errors[fieldName].message.toString()}
                    </Typography>
                  )}
                </>
              )}
            />
          </Grid>
        );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        {Object.entries(formObject).map(([fieldName, field]) =>
          renderField(fieldName, field)
        )}
      </Grid>
    </form>
  );
};

export default CustomForm;
