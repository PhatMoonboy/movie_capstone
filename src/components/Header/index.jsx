import { useNavigate } from "react-router-dom";
import useResponsive from "../../hook/useResponsive";
import NavbarDesktopTablet from "./NavbarDesktopTablet";
import NavbarMobile from "./NavbarMobile";

const HeaderPage = () => {
  const navigate = useNavigate();
  const { isDesktop, isMobile, isTablet } = useResponsive();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-black/80 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => navigate("/")}
            className="group inline-flex items-center gap-2"
            aria-label="Go to homepage"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-red-500 shadow">
              {/* simple reel icon */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-white"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 100 20h6a2 2 0 100-4h-2a4 4 0 110-8 4 4 0 014 4v2a2 2 0 104 0v-2A12 12 0 0012 2zM8 12a2 2 0 114 0 2 2 0 01-4 0z" />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-wide text-white group-hover:text-amber-400 transition-colors">
              BC85 MOVIE
            </span>
          </button>

          {/* Nav */}
          {(isDesktop || isTablet) && <NavbarDesktopTablet />}
          {isMobile && <NavbarMobile />}
        </div>
      </div>
    </header>
  );
};

export default HeaderPage;
