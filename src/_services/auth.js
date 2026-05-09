import API from "../_api";

export const login = async (data) => {

  const response = await API.post(
    "/login",
    data
  );

  return response.data;
};