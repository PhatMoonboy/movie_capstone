import React from "react";
import { useMediaQuery } from "react-responsive";

// hook co day du cac tinh chat cua 1 component (useEffect, useState) khac la hook se di xu ly logic con component se render giao dien
const useResponsive = () => {
  const isDesktop = useMediaQuery({
    minWidth: 1024,
  });

  const isTablet = useMediaQuery({
    minWidth: 640,
    maxWidth: 1023,
  });

  const isMobile = useMediaQuery({
    maxWidth: 639,
  });
  return {
    isDesktop,
    isTablet,
    isMobile,
  };
};

export default useResponsive;
