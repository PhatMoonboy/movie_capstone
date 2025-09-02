import React, { useState } from "react";
import { Button, Form, Input, Alert, Divider, Typography } from "antd";
import { userService } from "../../service/userService";
import { useDispatch } from "react-redux";
import { setInfoUserAction } from "../../stores/user";
import { keysLocalStorage, localStorageUtil } from "../../util/localStorage";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import MovieTheatre from "../../asset/MovieTheatre.json";
import { LoginOutlined } from "@ant-design/icons";
import Swal from "sweetalert2";

const { Title, Paragraph, Text } = Typography;

const onFinishFailed = (errorInfo) => {
  console.log("Failed:", errorInfo);
};

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      setApiError("");
      const responseLogin = await userService.login(values);
      const infoUser = responseLogin.data.content;

      dispatch(setInfoUserAction(infoUser));
      localStorageUtil.set(keysLocalStorage.INFO_USER, infoUser);

      // ⬇️ Thông báo SweetAlert2
      await Swal.fire({
        icon: "success",
        title: "Login successfully !",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
      });

      navigate("/");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.content ||
        error?.message ||
        "Sign in failed. Please try again.";
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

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
              Sign in
            </Title>
            <Paragraph className="!text-zinc-400 !mb-0">
              Welcome back to <Text className="text-amber-400">BC85 MOVIE</Text>
            </Paragraph>
          </div>

          {apiError && (
            <Alert
              className="mb-4"
              type="error"
              message="Authentication error"
              description={apiError}
              showIcon
            />
          )}

          <Form
            layout="vertical"
            name="login"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            disabled={loading}
            requiredMark={false}
          >
            <Form.Item
              label="Username"
              name="taiKhoan"
              rules={[
                { required: true, message: "Please enter your username" },
              ]}
            >
              <Input
                size="large"
                placeholder="john_doe"
                className="!rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="matKhau"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="••••••••"
                className="!rounded-xl"
              />
            </Form.Item>

            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-zinc-400 hover:text-black"
              >
                Create an account
              </button>
              <button
                type="button"
                className="text-zinc-400 opacity-60 cursor-not-allowed"
                title="Coming soon"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              icon={<LoginOutlined />}
              loading={loading}
              className="mt-4 !w-full !rounded-xl"
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </Form>

          <Divider className="!border-zinc-800" />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
