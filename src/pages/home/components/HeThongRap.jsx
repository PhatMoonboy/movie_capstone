import React, { useEffect, useState } from "react";
import { movieService } from "../../../service/movieService";
import { Empty, Input, Tag, Tooltip, Spin, Collapse } from "antd";
import { CalendarOutlined, ClusterOutlined } from "@ant-design/icons";

const { Panel } = Collapse;

const HeThongRap = () => {
  const [cinemaSystems, setCinemaSystems] = useState([]); // list of systems
  const [selectedSystem, setSelectedSystem] = useState(null); // selected system id
  const [schedules, setSchedules] = useState([]); // schedules by system
  const [loadingSystem, setLoadingSystem] = useState(false);
  const [loadingSchedule, setLoadingSchedule] = useState(false);
  const [search, setSearch] = useState("");

  // fetch systems
  const fetchHeThongRap = async () => {
    try {
      setLoadingSystem(true);
      const response = await movieService.getThongTinHeThongRap();
      setCinemaSystems(response.data.content || []);
    } catch (error) {
      console.log("Cinema systems error", error);
      setCinemaSystems([]);
    } finally {
      setLoadingSystem(false);
    }
  };

  // fetch schedules by system
  const fetchSchedules = async (maHeThongRap) => {
    try {
      setLoadingSchedule(true);
      const response = await movieService.getThongTinLichChieuHeThongRap(
        maHeThongRap
      );
      setSchedules(response.data.content || []);
    } catch (error) {
      console.log("Schedules error", error);
      setSchedules([]);
    } finally {
      setLoadingSchedule(false);
    }
  };

  useEffect(() => {
    fetchHeThongRap();
  }, []);

  const handleSelectSystem = (maHeThongRap) => {
    setSelectedSystem(maHeThongRap);
    fetchSchedules(maHeThongRap);
  };

  const filteredSystems = cinemaSystems.filter((c) =>
    (c.tenHeThongRap || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-zinc-50 py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">
            🎬 Cinema Systems & Schedules
          </h2>
          <p className="text-sm text-zinc-600">
            Pick a cinema system to explore clusters and showtimes.
          </p>
        </div>

        <div className="flex h-[70vh] border rounded-2xl overflow-hidden bg-white shadow-sm">
          {/* Left: systems */}
          <aside className="w-full sm:w-1/3 lg:w-1/4 border-r p-4 space-y-4">
            <Input
              allowClear
              placeholder="Search cinema system…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg"
            />
            <div className="overflow-y-auto h-[calc(70vh-84px)] pr-1">
              {loadingSystem ? (
                <div className="h-full flex items-center justify-center">
                  <Spin />
                </div>
              ) : filteredSystems.length === 0 ? (
                <Empty
                  description="No cinema system found"
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              ) : (
                <ul className="space-y-2">
                  {filteredSystems.map((cinema) => {
                    const active = selectedSystem === cinema.maHeThongRap;
                    return (
                      <li key={cinema.maHeThongRap}>
                        <button
                          onClick={() => handleSelectSystem(cinema.maHeThongRap)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition border ${
                            active
                              ? "bg-blue-600 text-white border-blue-600 shadow"
                              : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-800"
                          }`}
                          aria-pressed={active}
                        >
                          <div className="flex items-center gap-2">
                            <ClusterOutlined />
                            <span className="font-medium">
                              {cinema.tenHeThongRap}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>

          {/* Right: schedules */}
          <main className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <CalendarOutlined className="text-blue-600" />
              <h3 className="text-xl font-semibold text-zinc-900">Schedule</h3>
            </div>

            {!selectedSystem ? (
              <div className="mt-10">
                <Empty
                  description="Please select a cinema system to view the schedule"
                  image={Empty.PRESENTED_IMAGE_DEFAULT}
                />
              </div>
            ) : loadingSchedule ? (
              <div className="h-[40vh] flex items-center justify-center">
                <Spin tip="Loading schedules…" />
              </div>
            ) : schedules.length === 0 ? (
              <Empty
                description="No data"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            ) : (
              <div className="space-y-6">
                {schedules.map((heThong) => (
                  <div
                    key={heThong.maHeThongRap}
                    className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-sm"
                  >
                    <h4 className="text-lg md:text-xl font-semibold text-blue-700 mb-3">
                      {heThong.tenHeThongRap}
                    </h4>

                    <div className="space-y-4">
                      {heThong.lstCumRap.map((cumRap) => (
                        <div
                          key={cumRap.maCumRap}
                          className="rounded-xl border border-zinc-200"
                        >
                          <Collapse
                            bordered={false}
                            ghost
                            expandIconPosition="end"
                          >
                            <Panel
                              header={
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                  <span className="font-medium text-zinc-800">
                                    {cumRap.tenCumRap}
                                  </span>
                                  <span className="text-xs text-zinc-500">
                                    {cumRap.diaChi}
                                  </span>
                                </div>
                              }
                              key={cumRap.maCumRap}
                            >
                              <ul className="space-y-3">
                                {cumRap.danhSachPhim.map((phim) => (
                                  <li
                                    key={phim.maPhim}
                                    className="bg-zinc-50 rounded-lg p-3 border border-zinc-200"
                                  >
                                    <div className="flex flex-col gap-2">
                                      <span className="font-semibold text-zinc-900">
                                        🎥 {phim.tenPhim}
                                      </span>
                                      <div className="flex flex-wrap gap-2">
                                        {phim.lstLichChieuTheoPhim.map(
                                          (lich) => {
                                            const date = new Date(
                                              lich.ngayChieuGioChieu
                                            );
                                            const label = date.toLocaleString(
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
                                                key={lich.maLichChieu}
                                                title={date.toLocaleString()}
                                              >
                                                <Tag className="px-3 py-1 rounded-full border-blue-200">
                                                  {label}
                                                </Tag>
                                              </Tooltip>
                                            );
                                          }
                                        )}
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </Panel>
                          </Collapse>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};

export default HeThongRap;
