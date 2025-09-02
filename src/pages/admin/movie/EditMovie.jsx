import React, { useEffect, useMemo, useState } from "react";
import {
  Form,
  Input,
  Button,
  DatePicker,
  Switch,
  InputNumber,
  Upload,
  Radio,
  message,
  Spin,
  Typography,
  Card,
  Image,
  Space,
} from "antd";
import {
  UploadOutlined,
  SaveOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { movieService } from "../../../service/movieService";

const { Title, Text } = Typography;

const EditMovie = () => {
  const { maPhim } = useParams(); // '/admin/movies/edit/:maPhim'
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form] = Form.useForm();

  const [size, setSize] = useState("middle");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["movieDetail", maPhim],
    queryFn: async () => movieService.getMovieDetail(maPhim),
  });
  const detail = data?.data?.content;

  useEffect(() => {
    if (!detail) return;
    form.setFieldsValue({
      tenPhim: detail.tenPhim,
      trailer: detail.trailer,
      moTa: detail.moTa,
      ngayKhoiChieu: detail.ngayKhoiChieu ? dayjs(detail.ngayKhoiChieu) : null,
      dangChieu: detail.dangChieu,
      sapChieu: detail.sapChieu,
      hot: detail.hot,
      danhGia: detail.danhGia,
    });
    setPreview(detail.hinhAnh || "");
  }, [detail, form]);

  const uploadProps = useMemo(
    () => ({
      maxCount: 1,
      beforeUpload: (f) => {
        const okType =
          f.type === "image/jpeg" ||
          f.type === "image/png" ||
          f.type === "image/jpg";
        if (!okType) {
          message.error("Chỉ chấp nhận JPG/PNG");
          return Upload.LIST_IGNORE;
        }
        const isLt2M = f.size / 1024 / 1024 < 2;
        if (!isLt2M) {
          message.error("Ảnh phải < 2MB");
          return Upload.LIST_IGNORE;
        }
        setFile(f);
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target?.result || "");
        reader.readAsDataURL(f);
        return false;
      },
      onRemove: () => {
        setFile(null);
      },
      showUploadList: { showPreviewIcon: false },
    }),
    []
  );

  const handleFinish = async (values) => {
    try {
      if (!detail?.maPhim) {
        message.error("Không xác định được mã phim.");
        return;
      }

      const formData = new FormData();
      formData.append("maPhim", String(detail.maPhim));
      formData.append("tenPhim", values.tenPhim ?? "");
      formData.append("trailer", values.trailer ?? "");
      formData.append("moTa", values.moTa ?? "");
      formData.append(
        "ngayKhoiChieu",
        values.ngayKhoiChieu
          ? dayjs(values.ngayKhoiChieu).format("DD/MM/YYYY")
          : ""
      );
      formData.append("sapChieu", (values.sapChieu ?? false).toString());
      formData.append("dangChieu", (values.dangChieu ?? false).toString());
      formData.append("hot", (values.hot ?? false).toString());
      formData.append("danhGia", (values.danhGia ?? 0).toString());
      formData.append("maNhom", "GP01");
      if (file) formData.append("File", file); // KEY "File"

      await movieService.updateMovieUpload(formData);
      message.success("Cập nhật phim thành công!");
      qc.invalidateQueries({ queryKey: ["listMovie"] });
      navigate("/admin/movie", { replace: true });
    } catch (err) {
      message.error(
        err?.response?.data?.content ||
          err?.response?.data?.message ||
          "Cập nhật phim thất bại!"
      );
    }
  };

  if (isLoading)
    return (
      <div className="p-6">
        <Spin /> Đang tải…
      </div>
    );
  if (error)
    return (
      <div className="p-6 text-red-600">Không tải được chi tiết phim.</div>
    );

  return (
    <Card className="rounded-2xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Image
          src={preview || detail?.hinhAnh}
          alt={detail?.tenPhim}
          width={72}
          height={100}
          className="rounded object-cover"
          fallback="https://via.placeholder.com/72x100?text=No+Img"
        />
        <div>
          <Title level={4} className="!mb-0">
            Edit movie — {detail?.tenPhim}
          </Title>
          <Text type="secondary">
            Update metadata, schedule date and poster
          </Text>
        </div>
      </div>

      {/* Size switch */}
      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm text-gray-600">Form Size:</span>
        <Radio.Group
          value={size}
          onChange={(e) => setSize(e.target.value)}
          options={[
            { label: "Small", value: "small" },
            { label: "Default", value: "middle" },
            { label: "Large", value: "large" },
          ]}
          optionType="button"
          buttonStyle="solid"
        />
      </div>

      <Form
        form={form}
        layout="horizontal"
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 14 }}
        size={size}
        onFinish={handleFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Title"
          name="tenPhim"
          rules={[{ required: true, message: "Vui lòng nhập tên phim" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Trailer" name="trailer">
          <Input placeholder="https://..." />
        </Form.Item>

        <Form.Item label="Description" name="moTa">
          <Input />
        </Form.Item>

        <Form.Item
          label="Release date"
          name="ngayKhoiChieu"
          rules={[{ required: true, message: "Chọn ngày khởi chiếu" }]}
        >
          <DatePicker format="DD/MM/YYYY" className="w-full" />
        </Form.Item>

        <Form.Item label="Now showing" name="dangChieu" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item label="Coming soon" name="sapChieu" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item label="Hot" name="hot" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item
          label="Rating"
          name="danhGia"
          rules={[{ type: "number", min: 0, max: 10 }]}
        >
          <InputNumber min={0} max={10} />
        </Form.Item>

        <Form.Item label="Poster">
          <Space direction="vertical">
            <Upload {...uploadProps} listType="text">
              <Button icon={<UploadOutlined />}>
                Choose new image (optional)
              </Button>
            </Upload>
            {preview && (
              <Image
                src={preview}
                alt="preview"
                width={180}
                height={260}
                className="rounded border object-cover"
              />
            )}
          </Space>
        </Form.Item>

        <Form.Item label=" " colon={false}>
          <Space>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              Update
            </Button>
            <Button onClick={() => navigate(-1)} icon={<ArrowLeftOutlined />}>
              Cancel
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EditMovie;
