import { axiosCustom } from "./config";

export const userService = {
  login: (infoUser) => {
    return axiosCustom.post("/QuanLyNguoiDung/DangNhap", infoUser);
  },
  register: (infoUser) => {
    return axiosCustom.post("/QuanLyNguoiDung/DangKy", infoUser);
  },
  getInfoUser: () => {
    return axiosCustom.post("/QuanLyNguoiDung/ThongTinTaiKhoan");
  },
  updateInfoUser: (infoUser) => {
    return axiosCustom.put(
      "/QuanLyNguoiDung/CapNhatThongTinNguoiDung",
      infoUser
    );
  },
  addNewUser: (infoUser) => {
    return axiosCustom.post("/QuanLyNguoiDung/ThemNguoiDung", infoUser);
  },
  getListUser: (maNhom = "GP01", tuKhoa = "") =>
    axiosCustom.get("/QuanLyNguoiDung/LayDanhSachNguoiDung", {
      params: { MaNhom: maNhom, tuKhoa: tuKhoa || undefined },
      // nếu axiosCustom CHƯA gắn header, mở comment dòng dưới và set env:
      // headers: { TokenCybersoft: import.meta.env.VITE_TOKEN_CYBERSOFT },
    }),
  deleteUser: (taiKhoan) => {
    return axiosCustom.delete(
      `/QuanLyNguoiDung/XoaNguoiDung?TaiKhoan=${taiKhoan}`
    );
  },
};
