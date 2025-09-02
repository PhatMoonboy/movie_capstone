import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Dropdown, Avatar, Button, message } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  IdcardOutlined,
  LoginOutlined,
} from "@ant-design/icons";
import { setLogoutAction } from "../../stores/user";

const NavbarDesktopTablet = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { infoUser } = useSelector((state) => state.userSlice);

  const handleLogout = () => {
    dispatch(setLogoutAction());
    message.success("Logged out");
    navigate("/login", { replace: true });
  };

  if (!infoUser) {
    return (
      <div className="flex items-center gap-2">
        <Button
          type="primary"
          icon={<LoginOutlined />}
          onClick={() => navigate("/login")}
          className="!rounded-xl"
        >
          Log in
        </Button>
        <Button onClick={() => navigate("/register")} className="!rounded-xl">
          Register
        </Button>
      </div>
    );
  }

  const items = [
    {
      key: "logout",
      label: "Log out",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <Dropdown menu={{ items }} trigger={["click"]}>
      <button
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-700 hover:border-amber-500 hover:text-zinc-900 transition"
        aria-label="Open user menu"
      >
        <Avatar size="small" icon={<UserOutlined />} />
        <span className="max-w-[180px] truncate">{infoUser?.hoTen}</span>
      </button>
    </Dropdown>
  );
};

export default NavbarDesktopTablet;
