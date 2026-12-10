import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { trackPageView } from "../../lib/analytics";
import { CookieBanner } from "./CookieBanner";

export function RootLayout() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return (
    <>
      <Outlet />
      <CookieBanner />
    </>
  );
}
