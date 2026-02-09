import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5513/api",
  headers: {
    "Content-Type": "application/json",
  },
});

type LoginInput = {
  email: string;
  password: string;
};

export const login = async ({ email, password }: LoginInput) => {
  try {
    const response = await api.post("/users/login", { email, password });
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};
