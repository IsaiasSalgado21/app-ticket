import api from "./api";

// REGISTER
export const register = async (data: any) => {
  const response = await api.post("/register", data);
  return response.data;
};

// LOGIN
export const login = async (email: string, password: string) => {
  const response = await api.post("/login", {
    email,
    password
  });

  return response.data;
};

// GET USER (protegido)
export const getUser = async () => {
  const response = await api.get("/user");
  return response.data;
};