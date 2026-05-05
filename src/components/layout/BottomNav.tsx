import { NavLink } from "react-router-dom";

import { routes } from "../../constants/routes";
import { useCartStore } from "../../features/cart/store";
import { cn } from "../../lib/utils";
import { Icon } from "../ui/Icon";

const navItems = [
  { icon: "restaurant_menu", label: "Menu", path: routes.home },
  { icon: "shopping_basket", label: "Checkout", path: routes.checkout },
  { icon: "local_shipping", label: "Lacak", path: routes.lacakPesanan },
  { icon: "upload_file", label: "Upload", path: routes.uploadBukti },
];

export function BottomNav() {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-[70] grid h-[calc(76px+env(safe-area-inset-bottom,0px))] grid-cols-4 items-center border-t border-[#e4d8d2] bg-[rgba(255,252,247,0.96)] px-3.5 pb-[calc(8px+env(safe-area-inset-bottom,0px))] pt-2 shadow-[0_-10px_22px_rgba(92,41,25,0.1)] backdrop-blur-[14px] md:hidden"
    >
      {navItems.map((item) => (
        <NavLink
          className={({ isActive }) =>
            cn(
              "sr-display relative flex min-h-14 min-w-16 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-[0.04em] text-[#6e5751] transition-colors hover:bg-[#fff0ee] hover:text-[var(--sr-primary)]",
              isActive && "bg-[#fff0ee] text-[var(--sr-primary)]",
            )
          }
          key={item.path}
          to={item.path}
        >
          <Icon className="mb-0.5 text-[22px]" name={item.icon} />
          {item.label}
          {item.path === routes.checkout && totalItems > 0 ? (
            <span className="absolute right-5 top-1 h-2.5 w-2.5 rounded-full bg-[var(--sr-primary)]" />
          ) : null}
        </NavLink>
      ))}
    </nav>
  );
}
