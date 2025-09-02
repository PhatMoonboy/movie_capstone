import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userService } from "../../service/userService";
import { Modal, Form, Input, Button, message } from "antd";

export default function UserInfoPage() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchAccount = async () => {
    try {
      setErr(null);
      setLoading(true);
      const res = await userService.getInfoUser(); // POST /QuanLyNguoiDung/ThongTinTaiKhoan
      const data = res?.data?.content || null;
      setAccount(data);
      if (data) {
        form.setFieldsValue({
          taiKhoan: data.taiKhoan || "",
          email: data.email || "",
          matKhau: "",
          hoTen: data.hoTen || "",
          soDT: data.soDT || "",
        });
      }
    } catch (e) {
      setErr("Không tải được thông tin tài khoản.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await userService.getInfoUser();
        const data = res?.data?.content || null;
        if (mounted) {
          setAccount(data);
          if (data) {
            form.setFieldsValue({
              taiKhoan: data.taiKhoan || "",
              email: data.email || "",
              matKhau: "",
              hoTen: data.hoTen || "",
              soDT: data.soDT || "",
            });
          }
        }
      } catch (e) {
        if (mounted) setErr("Không tải được thông tin tài khoản.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initial = (account?.hoTen || account?.taiKhoan || "?")
    .toString()
    .trim()
    .charAt(0)
    .toUpperCase();

  const roleLabel =
    account?.loaiNguoiDung?.tenLoai || account?.maLoaiNguoiDung || "Người dùng";
  const roleClass = (() => {
    const key = (account?.maLoaiNguoiDung || roleLabel || "").toLowerCase();
    if (
      key.includes("admin") ||
      key.includes("quantri") ||
      key.includes("quản")
    )
      return "bg-red-100 text-red-700 ring-red-200";
    if (key.includes("khach") || key.includes("khách"))
      return "bg-blue-100 text-blue-700 ring-blue-200";
    return "bg-gray-100 text-gray-700 ring-gray-200";
  })();

  const copy = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      message.success("Đã sao chép!");
    } catch {
      message.error("Sao chép thất bại");
    }
  };

  const onOpenEdit = () => {
    // reset mật khẩu rỗng khi mở form
    form.setFieldsValue({ matKhau: "" });
    setEditOpen(true);
  };

  const onSubmitEdit = async () => {
    try {
      const values = await form.validateFields();
      // Nếu mật khẩu trống thì không gửi trường này (tuỳ backend). Ở đây vẫn gửi, nhưng bạn có thể xoá nếu cần
      const payload = { ...values };
      if (!payload.matKhau) delete payload.matKhau;

      setSubmitting(true);
      await userService.updateInfoUser(payload);
      message.success("Cập nhật thành công!");
      setEditOpen(false);
      await fetchAccount();
    } catch (e) {
      if (e?.errorFields) return; // lỗi validate của antd form
      message.error("Cập nhật thất bại. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto mt-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow">
          <div className="flex items-center gap-4">
            <div
              className="h-18 w-18 animate-pulse rounded-full bg-gray-200"
              style={{ height: 72, width: 72 }}
            />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-48 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-10 animate-pulse rounded-lg bg-gray-100"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="max-w-3xl mx-auto mt-6">
        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-5 w-5 rounded-full bg-red-500" />
            <div className="flex-1">
              <p className="font-medium text-red-700">{err}</p>
              <button
                onClick={fetchAccount}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M12 6V3L8 7l4 4V8a4 4 0 1 1-4 4H6a6 6 0 1 0 6-6z" />
                </svg>
                Thử lại
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!account) return null;

  const { taiKhoan, hoTen, email, soDT, maNhom } = account;

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div
            className="grid h-18 w-18 place-items-center rounded-full text-white shadow"
            style={{
              height: 72,
              width: 72,
              background: "linear-gradient(135deg,#2563eb, #60a5fa)",
              fontWeight: 700,
              fontSize: 28,
            }}
          >
            {initial}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-xl font-semibold text-gray-900">
                {hoTen || "—"}
              </h2>
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${roleClass}`}
              >
                {roleLabel}
              </span>
            </div>
            <p className="truncate text-gray-500">@{taiKhoan || "—"}</p>
          </div>

          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13L3 21l.05-1.935a4.5 4.5 0 011.13-1.897L16.862 4.487z"
                />
              </svg>
              Chỉnh sửa
            </button>

            <button
              onClick={fetchAccount}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M12 6V3L8 7l4 4V8a4 4 0 1 1-4 4H6a6 6 0 1 0 6-6z" />
              </svg>
              Làm mới
            </button>

            <button
              onClick={() => navigate("/info/history")}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Lịch sử
            </button>
          </div>
        </div>

        <hr className="my-4 border-gray-100" />

        {/* Details */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Email
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="truncate text-gray-900">{email || "—"}</p>
              {email && (
                <button
                  onClick={() => copy(email)}
                  className="shrink-0 rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs text-gray-700 hover:bg-gray-100"
                >
                  Sao chép
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">SĐT</p>
            <p className="mt-1 text-gray-900">{soDT || "—"}</p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Mã nhóm
            </p>
            <p className="mt-1 text-gray-900">{maNhom || "—"}</p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Loại người dùng
            </p>
            <p className="mt-1 text-gray-900">{roleLabel}</p>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal
        title={
          <span className="text-lg font-semibold">Cập nhật thông tin</span>
        }
        open={editOpen}
        onCancel={() => setEditOpen(false)}
        onOk={onSubmitEdit}
        okText={submitting ? "Đang lưu..." : "Lưu"}
        cancelText="Hủy"
        okButtonProps={{ loading: submitting }}
        className="[&_.ant-modal-content]:rounded-2xl"
      >
        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          className="mt-2"
          initialValues={{
            taiKhoan: account?.taiKhoan || "",
            email: account?.email || "",
            matKhau: "",
            hoTen: account?.hoTen || "",
            soDT: account?.soDT || "",
          }}
        >
          <Form.Item
            label="Tài khoản"
            name="taiKhoan"
            rules={[
              { required: true, message: "Vui lòng nhập tài khoản" },
              { min: 3, message: "Tối thiểu 3 ký tự" },
            ]}
          >
            <Input placeholder="Nhập tài khoản" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu (để trống nếu không đổi)"
            name="matKhau"
            rules={[{ min: 6, message: "Mật khẩu tối thiểu 6 ký tự" }]}
          >
            <Input.Password placeholder="••••••" autoComplete="new-password" />
          </Form.Item>

          <Form.Item
            label="Họ tên"
            name="hoTen"
            rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
          >
            <Input placeholder="Nguyễn Văn A" />
          </Form.Item>

          <Form.Item
            label="Số điện thoại"
            name="soDT"
            rules={[
              { required: true, message: "Vui lòng nhập số điện thoại" },
              {
                pattern: /^(0|\+84)[0-9]{9,10}$/,
                message: "SĐT không hợp lệ (bắt đầu 0 hoặc +84)",
              },
            ]}
          >
            <Input placeholder="0xxxxxxxxx" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
