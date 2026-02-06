import { createBrowserRouter } from "react-router";
import LoginPage from "@/pages/LoginPage";
// import HomePage from "@/pages/HomePage";
import RegisterPage from "@/pages/RegisterPage";
// import Home from "@/pages/HomePage";
import HomePage from "@/pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
    // element: <Home />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
]);

export default router;
