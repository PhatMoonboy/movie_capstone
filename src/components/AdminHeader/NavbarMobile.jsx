import React, { useState } from "react";
import { Button, Drawer, Divider, message } from "antd";
import {
  UnorderedListOutlined,
  LoginOutlined,
  UserAddOutlined,
  IdcardOutlined,
  SettingOutlined,
  LogoutOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLogoutAction } from "../../stores/user";

const NavbarMobile = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { infoUser } = useSelector((state) => state.userSlice);

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const go = (path) => {
    navigate(path);
    onClose();
  };

  const handleLogout = () => {
    dispatch(setLogoutAction());
    message.success("Logged out");
    onClose();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <button
        onClick={showDrawer}
        aria-label="Open menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 text-zinc-700 hover:border-amber-500 transition"
      >
        <UnorderedListOutlined />
      </button>

      <Drawer
        width={260}
        title="Menu"
        placement="left"
        open={open}
        onClose={onClose}
        closable
      >
        <div className="space-y-2">
          <Button
            block
            icon={<HomeOutlined />}
            className="!rounded-xl"
            onClick={() => go("/admin")}
          >
            Dashboard
          </Button>

          <Divider />

          {infoUser ? (
            <>
              <Button
                block
                icon={<IdcardOutlined />}
                className="!rounded-xl"
                onClick={() => go("/info")}
              >
                My Profile
              </Button>
              <Button
                block
                icon={<SettingOutlined />}
                className="!rounded-xl"
                onClick={() => go("/settings")}
              >
                Settings
              </Button>
              <Button
                block
                danger
                icon={<LogoutOutlined />}
                className="!rounded-xl"
                onClick={handleLogout}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button
                block
                type="primary"
                icon={<LoginOutlined />}
                className="!rounded-xl"
                onClick={() => go("/login")}
              >
                Log in
              </Button>
              <Button
                block
                icon={<UserAddOutlined />}
                className="!rounded-xl"
                onClick={() => go("/register")}
              >
                Register
              </Button>
            </>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default NavbarMobile;
