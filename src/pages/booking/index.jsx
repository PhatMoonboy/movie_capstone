import React, { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { movieService } from "../../service/movieService";
import {
  Alert,
  Button,
  Card,
  Divider,
  Empty,
  Spin,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import Swal from "sweetalert2";

import {
  CheckOutlined,
  CloseCircleOutlined,
  DollarOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

const Booking = () => {
  const { maLichChieu } = useParams();

  const [bookingInfo, setBookingInfo] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: string }
  const [loadingInfo, setLoadingInfo] = useState(false);

  // Fetch thông tin phòng vé
  const fetchBookingInfo = async () => {
    try {
      setLoadingInfo(true);
      const res = await movieService.getLayDanhSachPhongVe(maLichChieu);
      setBookingInfo(res.data.content);
      setMessage(null);
    } catch (err) {
      console.error("Lỗi lấy thông tin phòng vé", err);
      setMessage({ type: "error", text: "Unable to load showtime data." });
      setBookingInfo(null);
    } finally {
      setLoadingInfo(false);
    }
  };

  useEffect(() => {
    if (maLichChieu) fetchBookingInfo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maLichChieu]);

  // Xử lý chọn ghế
  const handleSelectSeat = (seat) => {
    if (seat.daDat) return; // ghế đã đặt không chọn được
    const isSelected = selectedSeats.find((s) => s.maGhe === seat.maGhe);
    if (isSelected) {
      setSelectedSeats(selectedSeats.filter((s) => s.maGhe !== seat.maGhe));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // Tính tổng tiền
  const totalPrice = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + seat.giaVe, 0),
    [selectedSeats]
  );

  const fmtVND = (n) =>
    (n || 0).toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  // Gọi API đặt vé
  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;

    const payload = {
      maLichChieu:
        Number(maLichChieu) || bookingInfo?.thongTinPhim?.maLichChieu,
      danhSachVe: selectedSeats.map((s) => ({
        maGhe: s.maGhe,
        giaVe: s.giaVe,
      })),
    };

    setIsSubmitting(true);
    setMessage(null);

    try {
      const res = await movieService.datVe(payload);

      // >>> SweetAlert2: hiện popup thành công
      const seatNames = selectedSeats.map((s) => s.tenGhe).join(", ");
      const total = fmtVND(totalPrice);
      const info = bookingInfo?.thongTinPhim || {};

      await Swal.fire({
        icon: "success",
        title: "Booking successful!",
        html: `
        <div style="text-align:left">
          <p><b>Movie:</b> ${info.tenPhim ?? ""}</p>
          <p><b>Cinema:</b> ${info.tenCumRap ?? ""} — ${info.tenRap ?? ""}</p>
          <p><b>Showtime:</b> ${info.ngayChieu ?? ""} — ${
          info.gioChieu ?? ""
        }</p>
          <p><b>Seats:</b> ${seatNames || "None"}</p>
          <p><b>Total:</b> ${total}</p>
        </div>
      `,
        confirmButtonText: "OK",
        confirmButtonColor: "#1677ff",
      });
      // <<< SweetAlert2

      setMessage({
        type: "success",
        text:
          res?.data?.message ||
          "Booking successful! Please check your ticket history.",
      });

      setSelectedSeats([]);
      await fetchBookingInfo();
    } catch (err) {
      console.error("Lỗi đặt vé", err);
      const apiMsg =
        err?.response?.data?.content ||
        err?.response?.data?.message ||
        err?.message ||
        "Booking failed. Please try again.";
      setMessage({ type: "error", text: apiMsg });

      // (tuỳ chọn) nếu muốn popup lỗi:
      // Swal.fire({ icon: "error", title: "Booking failed", text: apiMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (loadingInfo && !bookingInfo) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spin tip="Loading seats…" size="large" />
      </div>
    );
  }

  if (!bookingInfo) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        {message?.type === "error" ? (
          <Alert
            type="error"
            showIcon
            className="mb-4"
            message="Failed to load"
            description={message.text}
          />
        ) : null}
        <Empty
          description="No data available for this showtime."
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
        <div className="mt-6 flex justify-center">
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchBookingInfo}
            className="!rounded-xl"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const { thongTinPhim, danhSachGhe } = bookingInfo;

  return (
    <div className="bg-zinc-50">
      {/* Header info */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-5">
          <Title level={3} className="!mb-1">
            {thongTinPhim?.tenPhim || "Movie"}
          </Title>
          <div className="text-sm text-zinc-600">
            <span className="font-medium">{thongTinPhim?.tenCumRap}</span>
            {" · "}
            <span>{thongTinPhim?.tenRap}</span>
            {" · "}
            <span>
              {thongTinPhim?.ngayChieu} — {thongTinPhim?.gioChieu}
            </span>
          </div>
        </div>
      </section>

      {/* Main layout */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Seat map */}
          <Card
            bordered
            className="lg:col-span-2 rounded-2xl shadow-sm overflow-hidden"
            bodyStyle={{ padding: 20 }}
            title={<span className="font-semibold">Select seats</span>}
            extra={
              <div className="flex items-center gap-2">
                <Button
                  size="small"
                  disabled={selectedSeats.length === 0 || isSubmitting}
                  onClick={() => setSelectedSeats([])}
                  className="!rounded-xl"
                  icon={<CloseCircleOutlined />}
                >
                  Clear selection
                </Button>
                <Button
                  size="small"
                  type="default"
                  onClick={fetchBookingInfo}
                  loading={loadingInfo}
                  className="!rounded-xl"
                  icon={<ReloadOutlined />}
                >
                  Refresh
                </Button>
              </div>
            }
          >
            {/* Screen indicator */}
            <div className="mb-6">
              <div className="mx-auto max-w-4xl">
                <div className="text-center text-xs uppercase tracking-wider text-zinc-500 mb-2">
                  Screen
                </div>
                <div className="h-2 w-full rounded-full bg-gradient-to-r from-zinc-200 via-zinc-300 to-zinc-200" />
              </div>
            </div>

            {/* Seat grid */}
            <div className="mx-auto max-w-4xl">
              <div className="grid grid-cols-10 gap-2">
                {danhSachGhe.map((ghe) => {
                  const isSelected = !!selectedSeats.find(
                    (s) => s.maGhe === ghe.maGhe
                  );
                  const base =
                    "w-10 h-10 rounded-md flex items-center justify-center text-xs font-medium transition";
                  let classes = "";
                  if (ghe.daDat) {
                    classes =
                      "bg-red-500 text-white cursor-not-allowed ring-1 ring-red-600/40";
                  } else if (isSelected) {
                    classes =
                      "bg-emerald-600 text-white hover:bg-emerald-700 ring-1 ring-emerald-300/50";
                  } else if (ghe.loaiGhe === "Vip") {
                    classes =
                      "bg-amber-300 text-zinc-900 hover:bg-amber-400 ring-1 ring-amber-400/60";
                  } else {
                    classes =
                      "bg-zinc-200 text-zinc-800 hover:bg-zinc-300 ring-1 ring-zinc-300/60";
                  }

                  const labelType = ghe.daDat
                    ? "Booked"
                    : isSelected
                    ? "Selected"
                    : ghe.loaiGhe === "Vip"
                    ? "VIP"
                    : "Standard";

                  return (
                    <Tooltip
                      key={ghe.maGhe}
                      title={
                        <div className="text-xs">
                          Seat <b>{ghe.tenGhe}</b> — {fmtVND(ghe.giaVe)}{" "}
                          {ghe.loaiGhe === "Vip" ? "(VIP)" : ""}
                        </div>
                      }
                    >
                      <button
                        disabled={ghe.daDat || isSubmitting}
                        onClick={() => handleSelectSeat(ghe)}
                        className={`${base} ${classes}`}
                        aria-pressed={isSelected}
                        aria-label={`Seat ${ghe.tenGhe} - ${labelType}`}
                      >
                        {ghe.tenGhe}
                      </button>
                    </Tooltip>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-zinc-200 ring-1 ring-zinc-300/60" />
                  <span>Standard</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-amber-300 ring-1 ring-amber-400/60" />
                  <span>VIP</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-red-500 ring-1 ring-red-600/40" />
                  <span>Booked</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-emerald-600 ring-1 ring-emerald-300/50" />
                  <span>Selected</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Right: Summary */}
          <div className="lg:col-span-1">
            <Card
              className="rounded-2xl shadow-sm sticky top-24"
              bordered
              title={<span className="font-semibold">Booking summary</span>}
            >
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <Text type="secondary">Movie</Text>
                  <Text className="font-medium">{thongTinPhim?.tenPhim}</Text>
                </div>
                <div className="flex items-center justify-between">
                  <Text type="secondary">Cinema</Text>
                  <Text className="font-medium">{thongTinPhim?.tenCumRap}</Text>
                </div>
                <div className="flex items-center justify-between">
                  <Text type="secondary">Room</Text>
                  <Text className="font-medium">{thongTinPhim?.tenRap}</Text>
                </div>
                <div className="flex items-center justify-between">
                  <Text type="secondary">Date & Time</Text>
                  <Text className="font-medium">
                    {thongTinPhim?.ngayChieu} — {thongTinPhim?.gioChieu}
                  </Text>
                </div>
              </div>

              <Divider />

              <div>
                <Text type="secondary" className="text-sm">
                  Selected seats
                </Text>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedSeats.length === 0 ? (
                    <Tag>None</Tag>
                  ) : (
                    selectedSeats.map((s) => (
                      <Tag
                        key={s.maGhe}
                        className="rounded-full"
                        color="green"
                        icon={<CheckOutlined />}
                      >
                        {s.tenGhe}
                      </Tag>
                    ))
                  )}
                </div>
              </div>

              <Divider />

              <div className="flex items-center justify-between">
                <Text className="text-base">Total</Text>
                <Text className="text-lg font-semibold text-red-600">
                  {fmtVND(totalPrice)}
                </Text>
              </div>

              {message && (
                <Alert
                  className="mt-4"
                  type={message.type}
                  showIcon
                  message={
                    message.type === "success" ? "Success" : "Error occurred"
                  }
                  description={message.text}
                />
              )}

              <Button
                type="primary"
                className="!mt-5 !w-full !rounded-xl"
                size="large"
                icon={<DollarOutlined />}
                onClick={handleBooking}
                loading={isSubmitting}
                disabled={selectedSeats.length === 0 || isSubmitting}
              >
                {isSubmitting ? "Processing…" : "Book tickets"}
              </Button>

              <Button
                className="!mt-2 !w-full !rounded-xl"
                onClick={() => setSelectedSeats([])}
                disabled={selectedSeats.length === 0 || isSubmitting}
              >
                Clear selection
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
