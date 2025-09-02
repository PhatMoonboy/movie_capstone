import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export const roleUser = {
  ADMIN: "quanTri",
  USER: "khachHang",
};

const AuthCheck = ({
  children,
  isNeedLogin = false,
  pagePermission,
  adminRoot = "/admin",
  redirectUnauthorized = "/",
  redirectUnauthenticated = "/login",
  forceAdminHome = false,
  redirectIfLoggedIn = false, // <-- thêm prop này
}) => {
  const { infoUser } = useSelector((state) => state.userSlice);
  const location = useLocation();

  const isAuthenticated = !!infoUser;
  // Chuẩn hoá role đề phòng khác hoa/thường
  const role = infoUser?.maLoaiNguoiDung?.toLowerCase?.();
  const ADMIN = roleUser.ADMIN.toLowerCase();
  const inAdmin = location.pathname.startsWith(adminRoot);

  // 1) Trang yêu cầu đăng nhập mà chưa có user
  if (isNeedLogin && !isAuthenticated) {
    return (
      <Navigate
        to={redirectUnauthenticated}
        replace
        state={{ from: location }}
      />
    );
  }

  // 2) Ép ADMIN luôn ở khu admin khi vào vùng public
  if (forceAdminHome && isAuthenticated && role === ADMIN && !inAdmin) {
    return <Navigate to={adminRoot} replace state={{ from: location }} />;
  }

  // 3) Kiểm tra quyền trang (nếu có)
  if (pagePermission && isAuthenticated) {
    const allowed = new Set(
      (Array.isArray(pagePermission) ? pagePermission : [pagePermission]).map(
        (r) => r.toLowerCase()
      )
    );
    if (!allowed.has(role)) {
      return <Navigate to={redirectUnauthorized} replace />;
    }
  }

  // 4) Chặn nhánh admin nếu không phải ADMIN
  if (inAdmin && isAuthenticated && role !== ADMIN) {
    return <Navigate to={redirectUnauthorized} replace />;
  }

  // 5) Chỉ redirect khỏi trang auth (login/register) nếu bật redirectIfLoggedIn
  if (redirectIfLoggedIn && !isNeedLogin && isAuthenticated) {
    const from = location.state?.from?.pathname;
    const dest = role === ADMIN ? adminRoot : from || "/";
    if (dest !== location.pathname) {
      return <Navigate to={dest} replace />;
    }
  }

  return <>{children}</>;
};

export default AuthCheck;
