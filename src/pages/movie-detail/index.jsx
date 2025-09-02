import React, { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { movieService } from "../../service/movieService";
import {
  Breadcrumb,
  Button,
  Collapse,
  Divider,
  Empty,
  Image,
  Skeleton,
  Spin,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const MovieDetailPage = () => {
  const navigate = useNavigate();
  const { movieId } = useParams();

  const [movieDetail, setMovieDetail] = useState({});
  const [movieSchedule, setMovieSchedule] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [loadingSchedule, setLoadingSchedule] = useState(false);

  const fetchMovieDetail = async () => {
    try {
      setLoadingDetail(true);
      const res = await movieService.getMovieDetail(movieId);
      setMovieDetail(res.data.content || {});
    } catch (error) {
      console.log(error);
      setMovieDetail({});
    } finally {
      setLoadingDetail(false);
    }
  };

  const fetchMovieSchedule = async () => {
    try {
      setLoadingSchedule(true);
      const res = await movieService.getThongTinLichChieuPhim(movieId);
      setMovieSchedule(res.data.content?.heThongRapChieu || []);
    } catch (error) {
      console.log(error);
      setMovieSchedule([]);
    } finally {
      setLoadingSchedule(false);
    }
  };

  useEffect(() => {
    fetchMovieDetail();
    fetchMovieSchedule();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId]);

  const handleRedirectMovieSchedule = (maLichChieu) => {
    navigate(`/chiTietPhongVe/${maLichChieu}`);
  };

  const bgPoster = useMemo(
    () =>
      movieDetail?.hinhAnh ||
      "https://via.placeholder.com/1200x600?text=No+Poster",
    [movieDetail?.hinhAnh]
  );

  return (
    <div className="bg-zinc-50 min-h-screen">
      {/* Hero section */}
      <section className="relative">
        <div
          className="h-[320px] md:h-[420px] w-full bg-center bg-cover"
          style={{
            backgroundImage: `url(${bgPoster})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-4">
            <div className="flex gap-4 items-end">
              {/* Poster card */}
              <div className="hidden sm:block -translate-y-8">
                {loadingDetail ? (
                  <Skeleton.Image active style={{ width: 180, height: 260 }} />
                ) : (
                  <Image
                    width={180}
                    height={260}
                    className="rounded-2xl shadow-2xl object-cover"
                    src={movieDetail?.hinhAnh}
                    alt={movieDetail?.tenPhim}
                    fallback="https://via.placeholder.com/180x260?text=No+Image"
                    preview={{ mask: "Preview" }}
                  />
                )}
              </div>

              {/* Title + meta */}
              <div className="text-white">
                {loadingDetail ? (
                  <div className="pb-4">
                    <Skeleton
                      active
                      title={{ width: 320 }}
                      paragraph={{ rows: 2, width: ["60%", "40%"] }}
                      className="!bg-transparent !text-white"
                    />
                  </div>
                ) : (
                  <>
                    <Title level={2} className="!text-white !mb-1">
                      {movieDetail?.tenPhim || "Untitled"}
                    </Title>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-200">
                      {movieDetail?.biDanh && (
                        <Tag className="rounded-full border-white/40 text-white">
                          {movieDetail.biDanh}
                        </Tag>
                      )}
                      <Tag
                        icon={<CalendarOutlined />}
                        className="rounded-full border-white/40 text-white"
                      >
                        Showtimes below
                      </Tag>
                    </div>
                    <div className="mt-3">
                      {movieDetail?.trailer && (
                        <Button
                          type="primary"
                          icon={<PlayCircleOutlined />}
                          href={movieDetail.trailer}
                          target="_blank"
                          rel="noreferrer"
                          className="!rounded-xl"
                        >
                          Watch trailer
                        </Button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Overview */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <Title level={4} className="!mb-3">
                Overview
              </Title>
              {loadingDetail ? (
                <Skeleton active paragraph={{ rows: 5 }} />
              ) : movieDetail?.moTa ? (
                <Paragraph className="text-zinc-700 leading-relaxed">
                  {movieDetail.moTa}
                </Paragraph>
              ) : (
                <Empty description="No description available" />
              )}
              <Divider />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <Text type="secondary">Title</Text>
                  <p className="font-medium text-zinc-900">
                    {movieDetail?.tenPhim || "N/A"}
                  </p>
                </div>
                <div>
                  <Text type="secondary">Alias</Text>
                  <p className="font-medium text-zinc-900">
                    {movieDetail?.biDanh || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Showtimes */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <CalendarOutlined className="text-blue-600" />
                <Title level={4} className="!mb-0">
                  Showtimes
                </Title>
              </div>

              {loadingSchedule ? (
                <div className="py-16 flex justify-center">
                  <Spin tip="Loading showtimes…" />
                </div>
              ) : movieSchedule.length === 0 ? (
                <Empty description="No showtimes available" />
              ) : (
                <div className="space-y-4">
                  {movieSchedule.map((heThongRap) => (
                    <div
                      key={heThongRap.maHeThongRap}
                      className="rounded-xl border border-zinc-200"
                    >
                      <div className="px-4 py-3 border-b border-zinc-200 bg-zinc-50 rounded-t-xl">
                        <Text className="font-semibold text-blue-700">
                          {heThongRap.tenHeThongRap}
                        </Text>
                      </div>

                      <div className="p-4">
                        <Collapse accordion bordered={false} ghost>
                          {heThongRap.cumRapChieu?.map((cumRap) => (
                            <Panel
                              header={
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                  <span className="font-medium text-zinc-900">
                                    {cumRap.tenCumRap}
                                  </span>
                                  {cumRap.diaChi && (
                                    <span className="text-xs text-zinc-500">
                                      {cumRap.diaChi}
                                    </span>
                                  )}
                                </div>
                              }
                              key={cumRap.maCumRap}
                            >
                              {cumRap.lichChieuPhim?.length ? (
                                <div className="flex flex-wrap gap-2">
                                  {cumRap.lichChieuPhim.map((lich) => {
                                    const date = new Date(
                                      lich.ngayChieuGioChieu
                                    );
                                    const short = date.toLocaleString(
                                      undefined,
                                      {
                                        weekday: "short",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        day: "2-digit",
                                        month: "short",
                                      }
                                    );
                                    return (
                                      <Tooltip
                                        title={date.toLocaleString()}
                                        key={lich.maLichChieu}
                                      >
                                        <Tag
                                          onClick={() =>
                                            handleRedirectMovieSchedule(
                                              lich.maLichChieu
                                            )
                                          }
                                          className="px-3 py-1 rounded-full border-blue-200 cursor-pointer hover:!bg-blue-600 hover:!text-white"
                                        >
                                          {short}
                                        </Tag>
                                      </Tooltip>
                                    );
                                  })}
                                </div>
                              ) : (
                                <Text type="secondary" className="text-sm">
                                  No sessions here.
                                </Text>
                              )}
                            </Panel>
                          ))}
                        </Collapse>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Quick actions / Trailer */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <Title level={5} className="!mb-3">
                Quick actions
              </Title>
              <div className="flex flex-col gap-2">
                <Button
                  type="primary"
                  className="!rounded-xl"
                  icon={<CalendarOutlined />}
                  onClick={() =>
                    document
                      .getElementById("showtimes-anchor")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  View showtimes
                </Button>
                {movieDetail?.trailer && (
                  <Button
                    icon={<PlayCircleOutlined />}
                    href={movieDetail.trailer}
                    target="_blank"
                    rel="noreferrer"
                    className="!rounded-xl"
                  >
                    Watch trailer
                  </Button>
                )}
              </div>
            </div>

            <div
              id="showtimes-anchor"
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <Title level={5} className="!mb-2">
                Movie info
              </Title>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <Text type="secondary">Title</Text>
                  <Text className="font-medium">
                    {movieDetail?.tenPhim || "N/A"}
                  </Text>
                </div>
                <div className="flex justify-between gap-3">
                  <Text type="secondary">Alias</Text>
                  <Text className="font-medium">
                    {movieDetail?.biDanh || "N/A"}
                  </Text>
                </div>
              </div>
              <Divider />
              <Paragraph
                ellipsis={{ rows: 6, expandable: true, symbol: "more" }}
                className="text-zinc-700"
              >
                {movieDetail?.moTa || "No description available."}
              </Paragraph>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default MovieDetailPage;
