import { Grid } from "@mui/material";
import { loginFormTemplate } from "../constant";
import CustomForm from "../../../components/Form";
import type { CustomFormProps } from "../modal";

const LoginForm = ({form, handleSubmit}:CustomFormProps) => {
    return(
        <Grid container alignItems={"center"} justifyContent={"center"} className={'min-h-screen max-h-screen'}>
            <Grid size={{ xs: 11, sm:5.5, lg: 3.5 }}>
                <CustomForm
                    useFormInstance={form}
                    formObject={loginFormTemplate}
                    onSubmit={handleSubmit}
                    currentRole={"*"}
                />
            </Grid>
        </Grid>
    )
}

export default LoginForm;