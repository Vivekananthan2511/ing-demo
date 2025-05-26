import { Box } from "@mui/material";
import { useForm } from "react-hook-form";
import LoginForm from "./component";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import type { AuthState } from "../../redux/auth/modals";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/api";
import { END_POINTS } from "../../api/endpoint";
import type { AuthSuccessResponse, LoginFormData } from "./modal";
import { showToast } from "../../components/Toast";
import { TOAST_TYPE } from "../../components/Toast/constant";
import { AUTH_MESSAGES } from "./constant";
import { loginFailure, loginStart, loginSuccess } from "../../redux/auth/authSlice";
import CustomLoader from "../../sharedComponent/CustomLoader";


const Login = () => {
    const form:any = useForm();
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const {formState: {error}} = form;
    const { loading, isAuthenticated }: AuthState = useSelector((state: RootState) => state.auth);

    useEffect(()=>{
        const id = localStorage.getItem("id") as string;
        const role = localStorage.getItem("role") as string;
        const email = localStorage.getItem("email") as string;
        const token = localStorage.getItem("token") as string;
        if(isAuthenticated || (id && email && token && role)){
            if(!isAuthenticated){
                dispatch(loginSuccess({id, email, token, role}));
            }
            navigate('/home')
        }
           
    },[isAuthenticated])

    const handleSubmit = (data: LoginFormData) => {
        if (!error) 
            verifyAuthDetails(data)
    };

    const verifyAuthDetails = async (data: LoginFormData) => {
      try {
        dispatch(loginStart())
        const response = await api.get(END_POINTS.LOGIN.url);
        if(response){
            const foundUser:AuthSuccessResponse = response.find(
                (user:any) => user.email === data.email && user.password === data.password
            );
            if(foundUser){
                const {id, email, token, role} = foundUser;
                showToast(AUTH_MESSAGES.success, TOAST_TYPE.SUCCESS);
                dispatch(loginSuccess({id, email, token, role}));
                localStorage.setItem("id", id);
                localStorage.setItem("role", role);
                localStorage.setItem("email", email);
                localStorage.setItem("token", token);
                navigate('/home');
            }
            else{
                showToast(AUTH_MESSAGES.error, TOAST_TYPE.ERROR);
                dispatch(loginFailure(AUTH_MESSAGES.error))
            }
        }
      } catch (error) {
        showToast(error as string, TOAST_TYPE.ERROR);
        dispatch(loginFailure(error as string))
      }
    }

    return (
        <Box>
            {
             loading && <CustomLoader/>
            }
            <LoginForm form={form} handleSubmit={handleSubmit}/>
        </Box>
    );
};

export default Login;