import { axiosInstance } from "../../../config/axiosInstance";

export let loginApi = async (data) => {
  try {
    let res = await axiosInstance.post("/auth/login", data);
    return res;
  } catch (error) {
    console.log("error in login api", error);
  }
};

export let registerApi = async (data) => {
  try {
    let res = await axiosInstance.post("/auth/register", data);
    return res;
  } catch (error) {
    console.log("error in login api", error);
  }
};
