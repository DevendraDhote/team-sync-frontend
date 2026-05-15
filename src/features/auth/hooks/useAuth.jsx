import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { loginApi, registerApi } from "../api/authApi";
import { useDispatch } from "react-redux";
import { loginEmployee } from "../state/auth/authAction";

export let useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onLogin = async (data) => {
    try {
      dispatch(loginEmployee(data));
    } catch (error) {
      console.log("Error while login in", error);
    }
  };

  const onRegister = async (data) => {
    try {
      let res = await registerApi(data);
      console.log(res);
    } catch (error) {
      console.log("Error while login in", error);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onLogin,
    onRegister,
    navigate,
  };
};
