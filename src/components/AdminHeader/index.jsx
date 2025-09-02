import React from "react";
import { useNavigate } from "react-router-dom";
import useResponsive from "../../hook/useResponsive";
import NavbarDesktopTablet from "./NavbarDesktopTablet";
import NavbarMobile from "./NavbarMobile";
import FilmReelIcon from "../icons/FilmReelIcon"; // ⬅️ chỉnh path nếu khác

const HeaderAdminPage = () => {
  const navigate = useNavigate();
  const { isDesktop, isMobile, isTablet } = useResponsive();

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => navigate("/admin")}
            className="group inline-flex items-center gap-2"
            aria-label="Go to admin dashboard"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-red-500 shadow">
              <FilmReelIcon className="h-5 w-5 text-white" />
            </span>
            <span className="text-base font-semibold tracking-wide text-zinc-900 group-hover:text-amber-600 transition-colors">
              BC85 Admin
            </span>
          </button>

          {/* Nav */}
          {isDesktop || isTablet ? <NavbarDesktopTablet /> : null}
          {isMobile ? <NavbarMobile /> : null}
        </div>
      </div>
    </header>
  );
};

export default HeaderAdminPage;
