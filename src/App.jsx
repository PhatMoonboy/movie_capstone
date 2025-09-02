import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Button } from "antd";
import HomePage from "./pages/home";
import MovieDetailPage from "./pages/movie-detail";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import HomeTemplate from "./templates/HomeTemplate";
import AuthTemplate from "./templates/AuthTemplate";
import { renderRoutes } from "./routers";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>{renderRoutes()}</Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
