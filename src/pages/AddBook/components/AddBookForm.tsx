import { Grid } from "@mui/material"
import type { AddBookFormProps } from "../modals"
import CustomForm from "../../../components/Form"
import { AddBookFormObject } from "../constant"

const AddBookForm = ({form, handleSubmit}:AddBookFormProps)=> {
   return(
        <Grid container alignItems={"center"} justifyContent={"center"} mt={5}>
            <Grid size={{ xs: 12, md:4 }} className="border border-solid border-[#ddd] rounded-[5px] bg-[#f1f1f130] p-5">
                <CustomForm
                    useFormInstance={form}
                    formObject={AddBookFormObject}
                    onSubmit={handleSubmit}
                    currentRole={"*"}
                />
            </Grid>
        </Grid>
    )
}

export default AddBookForm