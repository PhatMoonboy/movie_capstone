import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Table,
  Input,
  Button,
  Popconfirm,
  Space,
  message,
  Card,
  Tag,
  Tooltip,
} from "antd";
import { userService } from "../../../service/userService";
import { useNavigate } from "react-router-dom";
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";

const AdminHomePage = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const [keyword, setKeyword] = useState("");

  const { data, error, isLoading, isFetching } = useQuery({
    queryKey: ["listUser", keyword],
    queryFn: async () => await userService.getListUser("GP01", keyword),
  });

  const listUser = data?.data?.content || [];

  const { mutate, isLoading: isDeleting } = useMutation({
    mutationFn: async (taiKhoan) => await userService.deleteUser(taiKhoan),
    onSuccess: () => {
      message.success("User has been deleted.");
      qc.invalidateQueries({ queryKey: ["listUser"] });
    },
    onError: () => message.error("Delete failed."),
  });

  const typeColor = (type) =>
    type === "quanTri"
      ? "geekblue"
      : type === "khachHang"
      ? "green"
      : "default";

  const columns = [
    {
      title: "Full name",
      dataIndex: "hoTen",
      key: "hoTen",
      ellipsis: true,
    },
    {
      title: "Username",
      dataIndex: "taiKhoan",
      key: "taiKhoan",
      ellipsis: true,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      responsive: ["md"],
      ellipsis: true,
    },
    {
      title: "Phone",
      dataIndex: "soDT",
      key: "soDT",
      responsive: ["md"],
    },
    {
      title: "User type",
      dataIndex: "maLoaiNguoiDung",
      key: "maLoaiNguoiDung",
      render: (v) => <Tag color={typeColor(v)}>{v}</Tag>,
      width: 130,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 160,
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="Delete user?"
            description={
              <span>
                Are you sure you want to delete{" "}
                <strong>{record.taiKhoan}</strong>?
              </span>
            }
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true, loading: isDeleting }}
            onConfirm={() => mutate(record.taiKhoan)}
          >
            <Button
              danger
              type="primary"
              size="small"
              icon={<DeleteOutlined />}
              loading={isDeleting}
            >
              Delete
            </Button>
          </Popconfirm>

          <Tooltip title="Edit user">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() =>
                navigate(`/admin/user/edit/${record.taiKhoan}`, {
                  state: { record },
                })
              }
            >
              Edit
            </Button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h3 className="m-0 text-xl font-semibold text-zinc-900">User List</h3>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/admin/user/new")}
          className="!rounded-xl"
        >
          Add user
        </Button>
      </div>

      {/* Toolbar */}
      <Card className="rounded-2xl">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <Space wrap>
            <Input
              prefix={<SearchOutlined className="text-zinc-400" />}
              placeholder="Search by name or username…"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onPressEnter={() => setKeyword(searchText.trim())}
              allowClear
              style={{ width: 320 }}
            />
            <Button
              type="primary"
              onClick={() => setKeyword(searchText.trim())}
              className="!rounded-xl"
            >
              Search
            </Button>
            <Button
              onClick={() => {
                setSearchText("");
                setKeyword("");
              }}
              className="!rounded-xl"
            >
              Clear
            </Button>
          </Space>

          <Button
            icon={<ReloadOutlined />}
            onClick={() => qc.invalidateQueries({ queryKey: ["listUser"] })}
            loading={isFetching}
            className="!rounded-xl"
          >
            Refresh
          </Button>
        </div>
      </Card>

      {/* Table */}
      <Card className="rounded-2xl">
        <Table
          columns={columns}
          dataSource={listUser}
          rowKey="taiKhoan"
          loading={isLoading}
          size="middle"
          bordered={false}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: 900 }}
        />
        {error ? (
          <div className="text-red-500 mt-2">Failed to load user list.</div>
        ) : null}
      </Card>
    </div>
  );
};

export default AdminHomePage;
