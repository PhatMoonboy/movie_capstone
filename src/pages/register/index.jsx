import React, { useEffect, useState } from "react";
import { Button, Form, Input, Alert, Divider, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { userService } from "../../service/userService";
import { keysLocalStorage, localStorageUtil } from "../../util/localStorage";
import Lottie from "lottie-react";
import MovieTheatre from "../../asset/MovieTheatre.json";
import { UserAddOutlined } from "@ant-design/icons";
import Swal from "sweetalert2";

const { Title, Paragraph, Text } = Typography;

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");

  // Nếu đã đăng nhập rồi thì không cho ở lại trang register
  useEffect(() => {
    const savedUser = localStorageUtil.get(keysLocalStorage.INFO_USER);
    if (savedUser) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      setApiError("");
      setApiSuccess("");

      const payload = {
        taiKhoan: values.taiKhoan,
        matKhau: values.matKhau,
        email: values.email,
        soDt: values.soDt,
        hoTen: values.hoTen,
        // maNhom: "GP01",
        // maLoaiNguoiDung: "khachHang",
      };

      await userService.register(payload);

      // ⬇️ Thông báo SweetAlert2
      await Swal.fire({
        icon: "success",
        title: "Register successfully!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
      });

      navigate("/login", { replace: true });
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.content ||
        error?.message ||
        "Registration failed. Please try again.";
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed = (err) => console.log("Failed:", err);

  return (
    <div className="w-full">
      <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-zinc-800/60 bg-zinc-900/70 shadow-2xl backdrop-blur lg:grid-cols-2">
        {/* Left: Lottie / Brand */}
        <div className="relative hidden items-center justify-center bg-gradient-to-br from-amber-500/10 via-red-500/10 to-transparent p-8 lg:flex">
          <div className="max-w-sm">
            <Lottie animationData={MovieTheatre} loop autoplay />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,255,255,0.04),_transparent_60%)]" />
        </div>

        {/* Right: Form */}
        <div className="bg-white p-6 sm:p-8">
          <div className="mb-6 text-center">
            <Title level={3} className="!text-white !mb-1">
              Create account
            </Title>
            <Paragraph className="!text-zinc-400 !mb-0">
              Join BC85 MOVIE to book tickets and more.
            </Paragraph>
          </div>

          {apiError && (
            <Alert
              className="mb-4"
              type="error"
              message="Registration error"
              description={apiError}
              showIcon
            />
          )}
          {apiSuccess && (
            <Alert
              className="mb-4"
              type="success"
              message={apiSuccess}
              showIcon
            />
          )}

          <Form
            layout="vertical"
            name="register"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            disabled={loading}
            requiredMark={false}
          >
            <Form.Item
              label="Username"
              name="taiKhoan"
              rules={[{ required: true, message: "Please enter a username" }]}
            >
              <Input
                size="large"
                placeholder="john_doe"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Full name"
              name="hoTen"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <Input
                size="large"
                placeholder="Nguyễn Văn A"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Invalid email address" },
              ]}
            >
              <Input
                size="large"
                placeholder="email@domain.com"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Phone"
              name="soDt"
              rules={[
                { required: true, message: "Please enter your phone number" },
                {
                  pattern: /^(0|\+84)\d{9,10}$/,
                  message: "Invalid phone number",
                },
              ]}
            >
              <Input
                size="large"
                placeholder="0xxxxxxxxx"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="matKhau"
              rules={[
                { required: true, message: "Please enter a password" },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.reject();
                    if (value.length < 6)
                      return Promise.reject(new Error("At least 6 characters"));
                    return Promise.resolve();
                  },
                },
              ]}
              hasFeedback
            >
              <Input.Password
                size="large"
                placeholder="••••••••"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Confirm password"
              name="confirm"
              dependencies={["matKhau"]}
              hasFeedback
              rules={[
                { required: true, message: "Please confirm your password" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("matKhau") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Re-enter password"
                className="!rounded-xl"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              icon={<UserAddOutlined />}
              loading={loading}
              className="!mt-2 !w-full !rounded-xl"
            >
              {loading ? "Creating account…" : "Create account"}
            </Button>

            <Button
              type="default"
              className="!mt-2 !w-full !rounded-xl"
              onClick={() => navigate("/login", { replace: true })}
            >
              Already have an account? Sign in
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
