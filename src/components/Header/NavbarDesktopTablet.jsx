import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLogoutAction } from "../../stores/user";
import { Button, Dropdown, Avatar } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  IdcardOutlined,
  LoginOutlined,
} from "@ant-design/icons";

const NavbarDesktopTablet = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { infoUser } = useSelector((state) => state.userSlice);

  const handleLogout = () => {
    dispatch(setLogoutAction());
  };

  const items = [
    {
      key: "profile",
      label: "My Profile",
      icon: <IdcardOutlined />,
      onClick: () => navigate("/info"),
    },
    { type: "divider" },
    {
      key: "logout",
      label: "Log out",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <nav className="flex items-center gap-3">
      {/* (Optional) bạn có thể thêm link điều hướng khác vào đây nếu cần */}
      {infoUser ? (
        <Dropdown menu={{ items }} trigger={["click"]}>
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/60 px-3 py-1.5 text-sm text-zinc-200 hover:border-amber-500 hover:text-white transition"
            aria-label="Open user menu"
          >
            <Avatar size="small" icon={<UserOutlined />} />
            <span className="max-w-[160px] truncate">{infoUser?.hoTen}</span>
          </button>
        </Dropdown>
      ) : (
        <div className="flex items-center gap-2">
          <Button
            type="primary"
            icon={<LoginOutlined />}
            onClick={() => navigate("/login")}
            className="!rounded-xl"
          >
            Log in
          </Button>
          <Button
            onClick={() => navigate("/register")}
            className="!rounded-xl border-amber-500 text-amber-400 hover:!text-white"
          >
            Register
          </Button>
        </div>
      )}
    </nav>
  );
};

export default NavbarDesktopTablet;
