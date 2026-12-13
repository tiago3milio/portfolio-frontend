import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { trackPageView } from "../../lib/analytics";
import { CookieBanner } from "./CookieBanner";
import { CustomCursor } from "./CustomCursor";

export function RootLayout() {
  const location = useLocation();
  const isAdminOrAuth =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/auth");

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "custom-cursor-active",
      !isAdminOrAuth,
    );
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isAdminOrAuth]);

  return (
    <>
      {!isAdminOrAuth && <CustomCursor />}
      <Outlet />
      {!isAdminOrAuth && <CookieBanner />}
    </>
  );
}
