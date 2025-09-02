import React, { useMemo, useState } from "react";
import Swal from "sweetalert2";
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
  Card,
  Image,
  Space,
} from "antd";
import { UploadOutlined, SaveOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { movieService } from "../../../service/movieService";

const AddMovie = () => {
  const [form] = Form.useForm();
  const [size, setSize] = useState("middle");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const uploadProps = useMemo(
    () => ({
      maxCount: 1,
      beforeUpload: (f) => {
        const isValidType =
          f.type === "image/jpeg" ||
          f.type === "image/png" ||
          f.type === "image/jpg";
        if (!isValidType) {
          message.error("Chỉ chấp nhận JPG/PNG.");
          return Upload.LIST_IGNORE;
        }
        const isLt2M = f.size / 1024 / 1024 < 2;
        if (!isLt2M) {
          message.error("Ảnh phải nhỏ hơn 2MB.");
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
        setPreview("");
      },
      showUploadList: { showPreviewIcon: false },
    }),
    []
  );

  const handleFinish = async (values) => {
    try {
      const formData = new FormData();
      formData.append("tenPhim", values.tenPhim ?? "");
      formData.append("trailer", values.trailer ?? "");
      formData.append("moTa", values.moTa ?? "");
      formData.append("maNhom", "GP01");
      const dateStr = values.ngayKhoiChieu
        ? dayjs(values.ngayKhoiChieu).format("DD/MM/YYYY")
        : "";
      formData.append("ngayKhoiChieu", dateStr);
      formData.append("sapChieu", (values.sapChieu ?? false).toString());
      formData.append("dangChieu", (values.dangChieu ?? false).toString());
      formData.append("hot", (values.hot ?? false).toString());
      formData.append("danhGia", (values.danhGia ?? 0).toString());
      formData.append("maPhim", "0");

      if (!file) {
        // vẫn dùng antd message cho validate upload
        message.error("Vui lòng chọn hình ảnh.");
        return;
      }
      formData.append("File", file);

      await movieService.addMovieUpload(formData);

      // ✅ SweetAlert2 success
      await Swal.fire({
        icon: "success",
        title: "Added successfully!",
        text: "Movie has been created.",
        confirmButtonColor: "#1677ff",
      });

      form.resetFields();
      setFile(null);
      setPreview("");
    } catch (err) {
      const msg =
        err?.response?.data?.content ||
        err?.response?.data?.message ||
        "Thêm phim thất bại!";
      // ❌ SweetAlert2 error
      Swal.fire({
        icon: "error",
        title: "Add failed",
        text: msg,
        confirmButtonColor: "#1677ff",
      });
    }
  };

  return (
    <Card className="rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Thêm mới phim</h2>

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
        initialValues={{
          sapChieu: false,
          dangChieu: false,
          hot: false,
          danhGia: 5,
        }}
        onFinish={handleFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Title"
          name="tenPhim"
          rules={[{ required: true, message: "Vui lòng nhập tên phim" }]}
        >
          <Input placeholder="Nhập tên phim" />
        </Form.Item>

        <Form.Item label="Trailer" name="trailer">
          <Input placeholder="https://..." />
        </Form.Item>

        <Form.Item label="Description" name="moTa">
          <Input placeholder="Nội dung tóm tắt" />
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

        <Form.Item label="Poster" required tooltip="Chỉ JPG/PNG, < 2MB">
          <Space direction="vertical">
            <Upload {...uploadProps} listType="text">
              <Button icon={<UploadOutlined />}>Choose File</Button>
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
          <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
            Thêm phim
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default AddMovie;
