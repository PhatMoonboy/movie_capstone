import { axiosCustom } from "./config";

export const movieService = {
  getListMovies: () => {
    return axiosCustom.get("/QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
  },
  getMovieDetail: (movieId) => {
    return axiosCustom.get(`/QuanLyPhim/LayThongTinPhim?Maphim=${movieId}`);
  },
  getThongTinHeThongRap: () => {
    return axiosCustom.get("QuanLyRap/LayThongTinHeThongRap");
  },
  getThongTinLichChieuHeThongRap: (maHeThongRap) => {
    return axiosCustom.get(
      `QuanLyRap/LayThongTinLichChieuHeThongRap?maHeThongRap=${maHeThongRap}`
    );
  },
  getThongTinLichChieuPhim: (maPhim) => {
    return axiosCustom.get(
      `QuanLyRap/LayThongTinLichChieuPhim?maPhim=${maPhim}`
    );
  },
  getLayDanhSachPhongVe: (maLichChieu) => {
    return axiosCustom.get(
      `QuanLyDatVe/LayDanhSachPhongVe?maLichChieu=${maLichChieu}`
    );
  },
  datVe: (payload) => {
    return axiosCustom.post("QuanLyDatVe/DatVe", payload);
  },
  getDanhSachPhim: (params) => {
    return axiosCustom.get("/QuanLyPhim/LayDanhSachPhim", params);
  },
  deleteMovie: (maPhim) => {
    return axiosCustom.delete(`/QuanLyPhim/XoaPhim`, maPhim);
  },
  addMovieUpload: (params) => {
    return axiosCustom.post("/QuanLyPhim/ThemPhimUploadHinh", params);
  },
  updateMovieUpload: (formData) => {
    return axiosCustom.post("/QuanLyPhim/CapNhatPhimUpload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  getThongTinCumRapTheoHeThong: (maHeThongRap) => {
    return axiosCustom.get(
      `QuanLyRap/LayThongTinCumRapTheoHeThong?maHeThongRap=${maHeThongRap}`
    );
  },
  taoLichChieu: (payload) => {
    return axiosCustom.post("QuanLyDatVe/TaoLichChieu", payload);
  },
};
