import { createBrowserRouter } from "react-router-dom";
import  LoginPage  from "../pages/login/LoginPage";
import  {DashboardPage}  from "../pages/dashboard/DashboardPage"
import  {UsersPage} from "../pages/users/UsersPage";
import  {AdminLayout}  from "./Layouts/AdminLayout"
import { UserDetailPage } from "../pages/users/UserDetailPage";


export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "users", element: <UsersPage /> },
      { path: "users/:id", element: <UserDetailPage /> },
    ],
  },
]);
