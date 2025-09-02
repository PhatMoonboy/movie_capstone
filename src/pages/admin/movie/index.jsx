import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Table,
  Tag,
  Popconfirm,
  message,
  Card,
  Button,
  Space,
  Tooltip,
  Image,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  EditOutlined,
  CalendarOutlined,
  DeleteOutlined,
  PlusOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { movieService } from "../../../service/movieService";

const MovieAdminPage = () => {
  const navigate = useNavigate();
  const qc = useQueryClient();

  // Lấy danh sách phim
  const { data, error, isLoading, isFetching } = useQuery({
    queryKey: ["listMovie"],
    queryFn: async () => await movieService.getDanhSachPhim(),
  });
  const listMovie = data?.data?.content || [];

  // Xoá phim
  const { mutate: deleteMovie, isLoading: isDeleting } = useMutation({
    mutationFn: async (maPhim) => await movieService.deleteMovie(maPhim),
    onSuccess: () => {
      message.success("Đã xoá phim");
      qc.invalidateQueries({ queryKey: ["listMovie"] });
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.content ||
        err?.response?.data?.message ||
        "Xoá phim thất bại";
      message.error(msg);
    },
  });

  const columns = [
    {
      title: "Poster",
      dataIndex: "hinhAnh",
      key: "hinhAnh",
      width: 90,
      render: (src, record) => (
        <Image
          src={src}
          alt={record.tenPhim}
          width={56}
          height={80}
          className="rounded object-cover"
          fallback="https://via.placeholder.com/56x80?text=No+Img"
          preview={{ mask: "Preview" }}
        />
      ),
    },
    { title: "Title", dataIndex: "tenPhim", key: "tenPhim", ellipsis: true },
    { title: "Alias", dataIndex: "biDanh", key: "biDanh", ellipsis: true },
    {
      title: "Release",
      dataIndex: "ngayKhoiChieu",
      key: "ngayKhoiChieu",
      width: 140,
      render: (d) =>
        d ? new Date(d).toLocaleString("vi-VN", { dateStyle: "medium" }) : "",
    },
    {
      title: "Rating",
      dataIndex: "danhGia",
      key: "danhGia",
      width: 90,
    },
    {
      title: "Status",
      key: "status",
      width: 220,
      render: (_, r) => (
        <Space size={[4, 4]} wrap>
          {r.hot && <Tag color="red">Hot</Tag>}
          {r.dangChieu ? (
            <Tag color="green">Đang chiếu</Tag>
          ) : (
            <Tag>Chưa chiếu</Tag>
          )}
          {r.sapChieu && <Tag color="gold">Sắp chiếu</Tag>}
        </Space>
      ),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 240,
      render: (_, record) => (
        <Space wrap>
          <Tooltip title="Edit movie">
            <Button
              icon={<EditOutlined />}
              onClick={() => navigate(`/admin/movies/edit/${record.maPhim}`)}
            >
              Edit
            </Button>
          </Tooltip>
          <Tooltip title="Create showtime">
            <Button
              type="default"
              icon={<CalendarOutlined />}
              className="!bg-blue-50"
              onClick={() => navigate(`/admin/movies/showtime/${record.maPhim}`)}
            >
              Showtime
            </Button>
          </Tooltip>
          <Popconfirm
            title={`Xoá phim "${record.tenPhim}"?`}
            okText="Xoá"
            cancelText="Huỷ"
            onConfirm={() => deleteMovie(record.maPhim)}
          >
            <Button
              danger
              type="primary"
              icon={<DeleteOutlined />}
              loading={isDeleting}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <Card className="rounded-2xl">
        <div className="flex items-center justify-between">
          <h3 className="m-0 text-xl font-semibold text-zinc-900">
            Movie List
          </h3>
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => qc.invalidateQueries({ queryKey: ["listMovie"] })}
              loading={isFetching}
              className="!rounded-xl"
            >
              Refresh
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className="!rounded-xl"
              onClick={() => navigate("/admin/addnew")}
            >
              Add movie
            </Button>
          </Space>
        </div>
      </Card>

      {/* Table */}
      <Card className="rounded-2xl">
        <Table
          rowKey="maPhim"
          columns={columns}
          dataSource={listMovie}
          loading={isLoading}
          size="middle"
          bordered={false}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: 1000 }}
        />
        {error && (
          <div className="text-red-600 mt-2">
            Không tải được danh sách phim.
          </div>
        )}
      </Card>
    </div>
  );
};

export default MovieAdminPage;
