import React, { useState, useMemo } from "react";
import { Layout, Menu } from "antd";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { DesktopOutlined, UserOutlined } from "@ant-design/icons";

// ⬇️ chỉnh path import theo cấu trúc dự án của bạn
import HeaderAdminPage from "../components/AdminHeader"; 

const { Sider, Content } = Layout;

function getItem(label, key, icon, children) {
  return { key, icon, children, label };
}

const AdminTemplate = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const items = useMemo(
    () => [
      getItem("User Management", "user", <UserOutlined />, [
        getItem(<NavLink to="/admin">Users</NavLink>, "/admin"),
        getItem(<NavLink to="/admin/user/new">Add User</NavLink>, "/admin/user/new"),
      ]),
      getItem("Movie Management", "movie", <DesktopOutlined />, [
        getItem(<NavLink to="/admin/movie">Movies</NavLink>, "/admin/movie"),
        getItem(<NavLink to="/admin/addnew">Add Movie</NavLink>, "/admin/addnew"),
      ]),
    ],
    []
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDER */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        width={240}
        theme="dark"
        className="!bg-zinc-950"
      >
        {/* Brand */}
        <div
          className="flex items-center gap-2 px-3 py-4 border-b border-zinc-800 cursor-pointer"
          onClick={() => navigate("/admin")}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-red-500 shadow">
            {/* bạn đã dùng FilmReelIcon trong HeaderAdminPage, nên ở đây chỉ hiển thị nền */}
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 100 20h6a2 2 0 100-4h-2a4 4 0 110-8 4 4 0 014 4v2a2 2 0 104 0v-2A12 12 0 0012 2zM8 12a2 2 0 114 0 2 2 0 01-4 0z" />
            </svg>
          </span>
          {!collapsed && (
            <span className="text-sm font-semibold tracking-wide text-white">
              BC85 Admin
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
          className="!bg-zinc-950"
        />
      </Sider>

      {/* MAIN */}
      <Layout>
        {/* Header mới đã tích hợp Logout, responsive, FilmReelIcon */}
        <HeaderAdminPage />

        <Content className="p-4 md:p-6 bg-zinc-50">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminTemplate;
