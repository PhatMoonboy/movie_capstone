import React, { useState } from "react";
import { Button, Drawer, Divider } from "antd";
import {
  UnorderedListOutlined,
  LoginOutlined,
  UserAddOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const NavbarMobile = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const go = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="text-white">
      <button
        onClick={showDrawer}
        aria-label="Open menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 hover:border-amber-500 transition"
      >
        <UnorderedListOutlined />
      </button>

      <Drawer
        width={240}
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
            onClick={() => go("/")}
          >
            Home
          </Button>

          <Divider />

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
        </div>
      </Drawer>
    </div>
  );
};

export default NavbarMobile;
