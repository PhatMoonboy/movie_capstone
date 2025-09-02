import { Route } from "react-router-dom";
import HomePage from "../pages/home";
import MovieDetailPage from "../pages/movie-detail";
import HomeTemplate from "../templates/HomeTemplate";
import AuthTemplate from "../templates/AuthTemplate";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import AuthCheck, { roleUser } from "../HOC/AuthCheck";
import UserInfoPage from "../pages/info-user";
import AdminTemplate from "../templates/AdminTemplate";
import AdminHomePage from "../pages/admin/home";
import MovieAdminPage from "../pages/admin/movie";
import Booking from "../pages/booking";
import AddMovie from "../pages/admin/movie/AddMovie";
import EditMovie from "../pages/admin/movie/EditMovie";
import ShowtimeCreate from "../pages/admin/movie/ShowTimeCreate";
import BookingHistoryList from "../pages/info-user/BookingHistoryList";
import AdminUserForm from "../pages/admin/home/AdminUserForm";

const routers = [
  {
    path: "",
    element: (
      // ADMIN vào public -> kéo về /admin, user KHÔNG bị redirect
      <AuthCheck forceAdminHome adminRoot="/admin">
        <HomeTemplate />
      </AuthCheck>
    ),
    child: [
      { path: "", element: <HomePage /> }, // public
      {
        path: "/detail/:movieId",
        element: (
          <AuthCheck isNeedLogin pagePermission={[roleUser.USER]}>
            <MovieDetailPage />
          </AuthCheck>
        ),
      },
      {
        path: "/info",
        element: (
          <AuthCheck isNeedLogin pagePermission={[roleUser.USER]}>
            <UserInfoPage />
          </AuthCheck>
        ),
      },
      {
        path: "/info/history",
        element: (
          <AuthCheck isNeedLogin pagePermission={[roleUser.USER]}>
            <BookingHistoryList />
          </AuthCheck>
        ),
      },

      {
        path: "/chiTietPhongVe/:maLichChieu",
        element: (
          <AuthCheck isNeedLogin pagePermission={[roleUser.USER]}>
            <Booking />
          </AuthCheck>
        ),
      },
    ],
  },

  {
    path: "",
    element: <AuthTemplate />,
    child: [
      {
        path: "/login",
        element: (
          <AuthCheck isNeedLogin={false} redirectIfLoggedIn>
            <LoginPage />
          </AuthCheck>
        ),
      },
      {
        path: "/register",
        element: (
          <AuthCheck isNeedLogin={false} redirectIfLoggedIn>
            <RegisterPage />
          </AuthCheck>
        ),
      },
    ],
  },

  {
    path: "admin",
    element: (
      <AuthCheck isNeedLogin pagePermission={[roleUser.ADMIN]}>
        <AdminTemplate />
      </AuthCheck>
    ),
    child: [
      { path: "", element: <AdminHomePage /> },
      { path: "movie", element: <MovieAdminPage /> },
      { path: "addnew", element: <AddMovie /> },
      { path: "movies/edit/:maPhim", element: <EditMovie /> },
      { path: "movies/showtime/:maPhim", element: <ShowtimeCreate /> },

      // ➜ User CRUD
      { path: "user/new", element: <AdminUserForm /> },
      { path: "user/edit/:taiKhoan", element: <AdminUserForm /> },
    ],
  },
];

export const renderRoutes = () => {
  return routers.map((template, index) => (
    <Route key={index} path={template.path} element={template.element}>
      {template.child?.map((item, indexChild) => (
        <Route key={indexChild} path={item.path} element={item.element} />
      ))}
    </Route>
  ));
};
