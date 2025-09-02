// templates/InfoUserTemplate.jsx
import React, { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { userService } from "../service/userService";

export default function InfoUserTemplate() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await userService.getInfoUser();
        if (mounted) setAccount(res?.data?.content);
      } catch (e) {
        if (mounted) setErr("Không tải được thông tin người dùng.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="info-container">
      <div className="tabs">
        {/* relative links */}
        <NavLink
          end
          to="."
          className={({ isActive }) => "tab" + (isActive ? " active" : "")}
        >
          Thông tin cá nhân
        </NavLink>
        <NavLink
          to="history"
          className={({ isActive }) => "tab" + (isActive ? " active" : "")}
        >
          Lịch sử đặt vé
        </NavLink>
      </div>

      <div className="panel">
        {loading && <div>Đang tải…</div>}
        {err && <div>{err}</div>}
        {!loading && !err && <Outlet context={{ account }} />}
      </div>

      <style>{`
        .info-container{max-width:920px;margin:24px auto;padding:0 12px}
        .tabs{display:flex;gap:8px;margin-bottom:16px}
        .tab{padding:8px 12px;border:1px solid #dcdcdc;border-radius:8px;text-decoration:none;color:#222}
        .tab.active{background:#111;color:#fff;border-color:#111}
        .panel{background:#fff;border:1px solid #eee;border-radius:12px;padding:16px}
      `}</style>
    </div>
  );
}
