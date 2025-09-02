import React, { useEffect, useMemo } from "react";
import Swal from "sweetalert2";
// (optional) import "sweetalert2/dist/sweetalert2.min.css";

import {
  Button,
  Form,
  Input,
  Select,
  Space,
  Typography,
  message,
  Card,
} from "antd";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userService } from "../../../service/userService";

const { Title } = Typography;

const USER_TYPE_OPTIONS = [
  { value: "khachHang", label: "Customer" },
  { value: "quanTri", label: "Admin" },
];

const AdminUserForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const qc = useQueryClient();
  const { taiKhoan } = useParams();
  const isEdit = Boolean(taiKhoan);

  const { data: infoRes } = useQuery({
    queryKey: ["userInfoByParam", taiKhoan],
    enabled: isEdit && !location.state?.record,
    queryFn: async () => {
      const res = await userService.getListUser("GP01", taiKhoan);
      return res?.data?.content?.find((u) => u.taiKhoan === taiKhoan) ?? null;
    },
  });

  const recordFromList = location.state?.record;
  const infoFromAPI = infoRes || {};

  const initialValues = useMemo(
    () => ({
      taiKhoan: recordFromList?.taiKhoan || infoFromAPI?.taiKhoan || "",
      matKhau: recordFromList?.matKhau || infoFromAPI?.matKhau || "",
      email: recordFromList?.email || infoFromAPI?.email || "",
      soDt: recordFromList?.soDt || infoFromAPI?.soDt || "",
      hoTen: recordFromList?.hoTen || infoFromAPI?.hoTen || "",
      maLoaiNguoiDung:
        recordFromList?.maLoaiNguoiDung ||
        infoFromAPI?.maLoaiNguoiDung ||
        "khachHang",
      maNhom: "GP01",
    }),
    [recordFromList, infoFromAPI]
  );

  useEffect(() => {
    form.setFieldsValue(initialValues);
  }, [initialValues, form]);

  const { mutate: addUser, isLoading: adding } = useMutation({
    mutationFn: (payload) => userService.addNewUser(payload),
    onSuccess: async () => {
      await Swal.fire({
        icon: "success",
        title: "User created",
        text: "The user has been added successfully.",
        confirmButtonColor: "#1677ff",
      });
      qc.invalidateQueries({ queryKey: ["listUser"] });
      navigate("/admin");
    },
    onError: (e) => {
      const msg = e?.response?.data?.content || "Create failed";
      Swal.fire({
        icon: "error",
        title: "Create failed",
        text: msg,
        confirmButtonColor: "#1677ff",
      });
    },
  });

  const { mutate: updateUser, isLoading: updating } = useMutation({
    mutationFn: (payload) => userService.updateInfoUser(payload),
    onSuccess: async () => {
      await Swal.fire({
        icon: "success",
        title: "User updated",
        text: "The user has been updated successfully.",
        confirmButtonColor: "#1677ff",
      });
      qc.invalidateQueries({ queryKey: ["listUser"] });
      navigate("/admin");
    },
    onError: (e) => {
      const msg = e?.response?.data?.content || "Update failed";
      Swal.fire({
        icon: "error",
        title: "Update failed",
        text: msg,
        confirmButtonColor: "#1677ff",
      });
    },
  });

  const onFinish = (values) => {
    const payload = {
      taiKhoan: values.taiKhoan?.trim(),
      matKhau: values.matKhau,
      email: values.email?.trim(),
      soDt: values.soDt?.trim(), // đúng key backend
      maNhom: "GP01",
      maLoaiNguoiDung: values.maLoaiNguoiDung,
      hoTen: values.hoTen?.trim(),
    };
    isEdit ? updateUser(payload) : addUser(payload);
  };

  return (
    <div className="space-y-4">
      <Title level={3} className="!mb-0">
        {isEdit ? "Edit user" : "Add user"}
      </Title>

      <Card className="rounded-2xl max-w-3xl">
        <Form
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={onFinish}
        >
          <Form.Item
            label="Username"
            name="taiKhoan"
            rules={[{ required: true }]}
          >
            <Input placeholder="Enter username" disabled={isEdit} />
          </Form.Item>

          <Form.Item
            label="Password"
            name="matKhau"
            rules={[{ required: true }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true }, { type: "email" }]}
          >
            <Input placeholder="name@example.com" />
          </Form.Item>

          <Form.Item label="Phone" name="soDt" rules={[{ required: true }]}>
            <Input placeholder="036..." />
          </Form.Item>

          <Form.Item
            label="Full name"
            name="hoTen"
            rules={[{ required: true }]}
          >
            <Input placeholder="Nguyễn Văn A" />
          </Form.Item>

          <Form.Item
            label="User type"
            name="maLoaiNguoiDung"
            rules={[{ required: true, message: "Please select a user type" }]}
          >
            <Select
              placeholder="Select type"
              options={USER_TYPE_OPTIONS}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item name="maNhom" hidden initialValue="GP01">
            <Input />
          </Form.Item>

          <Space>
            <Button onClick={() => navigate(-1)}>⟵ Back</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={adding || updating}
            >
              {isEdit ? "Save changes" : "Create user"}
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
};

export default AdminUserForm;
