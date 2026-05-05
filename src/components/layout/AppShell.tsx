import { Outlet, useLocation } from "react-router-dom";

import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

export function AppShell() {
  const { pathname } = useLocation();
  const isDetail = pathname.startsWith("/produk/");
  const isSuccess = pathname === "/pesanan/success";

  return (
    <div className={isSuccess ? "min-h-screen text-[#1c1c19]" : isDetail ? "min-h-screen text-[#1c1c19]" : "min-h-screen pb-[calc(88px+env(safe-area-inset-bottom,0px))] pt-16 text-[#1c1c19] md:pb-0"}>
      {!isSuccess ? <Header compact={isDetail} /> : null}
      <main className={isDetail ? "w-full md:mx-auto md:max-w-7xl md:pt-16" : isSuccess ? "flex min-h-screen items-center justify-center p-4 md:p-8" : "mx-auto w-full max-w-7xl px-4 py-4 md:py-6"}>
        <Outlet />
      </main>
      {!isDetail && !isSuccess ? <BottomNav /> : null}
    </div>
  );
}
