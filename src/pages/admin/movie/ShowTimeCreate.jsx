import React, { useMemo, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  Form,
  Select,
  DatePicker,
  InputNumber,
  Button,
  Row,
  Col,
  message,
  Skeleton,
  Typography,
  Image,
  Space,
} from "antd";
import {
  FieldTimeOutlined,
  SaveOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { movieService } from "../../../service/movieService";

const { Title, Text } = Typography;

const ShowtimeCreate = () => {
  const { maPhim } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const { data: movieRes, isLoading: loadingMovie } = useQuery({
    queryKey: ["movieDetail", maPhim],
    queryFn: () => movieService.getMovieDetail(maPhim),
  });
  const movie = movieRes?.data?.content;

  const { data: htRes, isLoading: loadingHT } = useQuery({
    queryKey: ["heThongRap"],
    queryFn: () => movieService.getThongTinHeThongRap(),
  });
  const heThongRap = htRes?.data?.content || [];

  const [maHeThongRap, setMaHeThongRap] = useState();

  const { data: crRes, isLoading: loadingCR } = useQuery({
    queryKey: ["cumRapTheoHeThong", maHeThongRap],
    queryFn: () => movieService.getThongTinCumRapTheoHeThong(maHeThongRap),
    enabled: !!maHeThongRap,
  });
  const cumRapList = useMemo(() => crRes?.data?.content || [], [crRes]);

  const onFinish = async (values) => {
    try {
      const payload = {
        maPhim: Number(maPhim),
        ngayChieuGioChieu: dayjs(values.ngayChieuGioChieu).format(
          "DD/MM/YYYY HH:mm:ss"
        ),
        maRap: values.maRap,
        giaVe: Number(values.giaVe),
      };

      await movieService.taoLichChieu(payload);

      await Swal.fire({
        icon: "success",
        title: "Showtime created",
        text: "The showtime has been created successfully.",
        confirmButtonColor: "#1677ff",
      });

      navigate("/admin/movie", { replace: true });
    } catch (err) {
      const msg =
        err?.response?.data?.content ||
        err?.response?.data?.message ||
        "Tạo lịch chiếu thất bại!";
      Swal.fire({
        icon: "error",
        title: "Create failed",
        text: msg,
        confirmButtonColor: "#1677ff",
      });
    }
  };

  return (
    <Card className="rounded-2xl">
      {/* Header phim */}
      {loadingMovie ? (
        <Skeleton active avatar paragraph={{ rows: 3 }} />
      ) : (
        <div className="flex items-center gap-4 mb-6">
          <Image
            src={movie?.hinhAnh}
            alt={movie?.tenPhim}
            width={72}
            height={100}
            className="rounded object-cover"
            fallback="https://via.placeholder.com/72x100?text=No+Img"
          />
          <div>
            <Title level={4} className="!mb-0">
              Create showtime {movie?.tenPhim ? `— ${movie.tenPhim}` : ""}
            </Title>
            <Text type="secondary">Select chain, cluster, time and price</Text>
          </div>
        </div>
      )}

      {/* Form */}
      <Row gutter={24} align="top">
        <Col xs={24} md={14} lg={12}>
          <Form
            form={form}
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            onFinish={onFinish}
            initialValues={{ giaVe: 75000 }}
            requiredMark={false}
          >
            <Form.Item
              label="Cinema system"
              name="maHeThongRap"
              rules={[{ required: true, message: "Chọn hệ thống rạp" }]}
            >
              <Select
                placeholder="Choose system"
                loading={loadingHT}
                options={heThongRap.map((h) => ({
                  value: h.maHeThongRap,
                  label: h.tenHeThongRap,
                }))}
                onChange={(val) => {
                  setMaHeThongRap(val);
                  form.setFieldsValue({ maRap: undefined });
                }}
              />
            </Form.Item>

            <Form.Item
              label="Cluster"
              name="maRap"
              rules={[{ required: true, message: "Chọn cụm rạp" }]}
            >
              <Select
                placeholder="Choose cluster"
                loading={loadingCR}
                disabled={!maHeThongRap}
                options={cumRapList.map((c) => ({
                  value: c.maCumRap, // dùng maCumRap làm maRap
                  label: `${c.tenCumRap} — ${c.diaChi || ""}`,
                }))}
              />
            </Form.Item>

            <Form.Item
              label="Date & time"
              name="ngayChieuGioChieu"
              rules={[{ required: true, message: "Chọn ngày giờ chiếu" }]}
            >
              <DatePicker
                className="w-full"
                format="DD/MM/YYYY HH:mm:ss"
                showTime={{ format: "HH:mm:ss" }}
              />
            </Form.Item>

            <Form.Item
              label="Price (VND)"
              name="giaVe"
              rules={[{ required: true, message: "Nhập giá vé" }]}
            >
              <InputNumber className="w-full" min={50000} step={5000} />
            </Form.Item>

            <Form.Item label=" " colon={false}>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SaveOutlined />}
                >
                  Create
                </Button>
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Col>
      </Row>
    </Card>
  );
};

export default ShowtimeCreate;
