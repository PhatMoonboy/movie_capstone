import React, { useEffect, useMemo, useState } from "react";
import { userService } from "../../service/userService"; // đổi path nếu cần
import {
  Card,
  List,
  Image,
  Tag,
  Space,
  Typography,
  Skeleton,
  Alert,
  Empty,
  Tooltip,
  Input,
  Pagination,
  Divider,
  Button,
} from "antd";
import {
  ReloadOutlined,
  ClockCircleOutlined,
  FieldTimeOutlined,
} from "@ant-design/icons";

const { Text, Title } = Typography;

function fmt2(n) {
  return String(n).padStart(2, "0");
}
function formatDateTime(isoStr) {
  const d = new Date(isoStr);
  return `${fmt2(d.getDate())}-${fmt2(
    d.getMonth() + 1
  )}-${d.getFullYear()} ${fmt2(d.getHours())}:${fmt2(d.getMinutes())}:${fmt2(
    d.getSeconds()
  )}`;
}

export default function BookingHistoryList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const fetchData = async () => {
    try {
      setErr(null);
      setLoading(true);
      const res = await userService.getInfoUser();
      const list = res?.data?.content?.thongTinDatVe || [];
      setBookings(list);
    } catch (e) {
      setErr("Không tải được lịch sử đặt vé.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await userService.getInfoUser();
        const list = res?.data?.content?.thongTinDatVe || [];
        if (mounted) setBookings(list);
      } catch (e) {
        if (mounted) setErr("Không tải được lịch sử đặt vé.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!q) return bookings;
    const key = q.toLowerCase().trim();
    return bookings.filter((b) =>
      [
        b.tenPhim,
        b.maVe,
        b?.danhSachGhe?.[0]?.tenCumRap,
        b?.danhSachGhe?.[0]?.tenHeThongRap,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(key))
    );
  }, [bookings, q]);

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-4">
        <div>
          <Title level={3} className="!mb-0">
            Lịch sử đặt vé
          </Title>
          <Text type="secondary">Xem lại các vé đã đặt của bạn</Text>
        </div>
        <Space wrap>
          <Input.Search
            allowClear
            placeholder="Tìm theo tên phim, mã vé, rạp…"
            onSearch={(v) => {
              setQ(v);
              setPage(1);
            }}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            className="min-w-[260px]"
          />
          <Button icon={<ReloadOutlined />} onClick={fetchData}>
            Làm mới
          </Button>
        </Space>
      </div>

      <Card className="rounded-2xl shadow-sm">
        {loading ? (
          <div>
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="border-b last:border-b-0 border-gray-100 py-4"
              >
                <Skeleton active avatar paragraph={{ rows: 2 }} />
              </div>
            ))}
          </div>
        ) : err ? (
          <Alert
            type="error"
            showIcon
            message={err}
            action={
              <Button
                size="small"
                icon={<ReloadOutlined />}
                onClick={fetchData}
              >
                Thử lại
              </Button>
            }
          />
        ) : total === 0 ? (
          <Empty description="Chưa có vé nào" className="my-6" />
        ) : (
          <>
            <List
              itemLayout="vertical"
              dataSource={visible}
              renderItem={(v, idx) => {
                const firstSeat = v.danhSachGhe?.[0];
                const heThong =
                  firstSeat?.tenHeThongRap || firstSeat?.maHeThongRap || "—";
                const cumRap = firstSeat?.tenCumRap || "";
                const rap = firstSeat?.tenRap || firstSeat?.maRap || "—";
                const seats = (v.danhSachGhe || []).map((g) => g.tenGhe);
                const gheStr = seats.join(", ");
                const price = Number(v.giaVe || 0).toLocaleString("vi-VN");

                return (
                  <List.Item key={v.maVe || idx} className="py-5">
                    <div className="flex items-start gap-4">
                      <div className="relative overflow-hidden rounded-xl border border-gray-200">
                        <Image
                          src={v.hinhAnh}
                          alt={v.tenPhim}
                          width={110}
                          height={150}
                          className="object-cover"
                          fallback="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='110' height='150'/>"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Text className="text-lg font-semibold truncate">
                            {v.tenPhim}
                          </Text>
                          <Tag className="rounded-full">{heThong}</Tag>
                          {cumRap && (
                            <Tag color="blue" className="rounded-full">
                              {cumRap}
                            </Tag>
                          )}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-gray-600">
                          <Space size={6}>
                            <ClockCircleOutlined />
                            <Text>{formatDateTime(v.ngayDat)}</Text>
                          </Space>
                          <span className="mx-1">•</span>
                          <Text>Rạp {rap}</Text>
                        </div>

                        <div className="mt-3">
                          <div className="inline-flex items-center gap-2 rounded-xl border border-gray-900 px-3 py-2 text-sm font-medium">
                            Ghế:
                            <Tooltip title={gheStr}>
                              <span className="truncate max-w-[320px] align-middle">
                                {gheStr || "—"}
                              </span>
                            </Tooltip>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                          <Tag color="green" className="rounded-full">
                            Mã vé: {v.maVe}
                          </Tag>
                          <Tag color="volcano" className="rounded-full">
                            Giá: {price} đ
                          </Tag>
                          <Tag
                            icon={<FieldTimeOutlined />}
                            className="rounded-full"
                          >
                            {v.thoiLuongPhim} phút
                          </Tag>
                        </div>
                      </div>
                    </div>
                    <Divider className="!my-4" />
                  </List.Item>
                );
              }}
            />

            <div className="flex justify-between items-center pt-2">
              <Text type="secondary">Tổng: {total} vé</Text>
              <Pagination
                current={page}
                pageSize={pageSize}
                total={total}
                showSizeChanger
                onChange={(p, ps) => {
                  setPage(p);
                  setPageSize(ps);
                }}
              />
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
