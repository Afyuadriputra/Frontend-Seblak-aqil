import { Link, NavLink } from "react-router-dom";

import { routes } from "../../constants/routes";
import { cn } from "../../lib/utils";
import { Icon } from "../ui/Icon";

const navItems = [
  { icon: "restaurant_menu", label: "Menu", path: routes.home },
  { icon: "shopping_basket", label: "Checkout", path: routes.checkout },
  { icon: "local_shipping", label: "Lacak", path: routes.lacakPesanan },
  { icon: "upload_file", label: "Upload", path: routes.uploadBukti },
];

type HeaderProps = {
  compact?: boolean;
};

export function Header({ compact = false }: HeaderProps) {
  return (
    <header className={cn("fixed inset-x-0 top-0 z-[70] h-16 border-b border-[#e4d8d2] bg-[rgba(255,252,247,0.96)] backdrop-blur-[14px]", compact && "hidden md:block")}>
      <div className="mx-auto flex h-full w-[min(100%-32px,1120px)] items-center justify-between gap-5">
        <Link aria-label="Seblak Rika - kembali ke menu" className="sr-display inline-flex items-center gap-2.5 whitespace-nowrap text-xl font-black tracking-[-0.01em] text-[var(--sr-primary)]" to={routes.home}>
          <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-[var(--sr-primary)] text-white shadow-[0_10px_28px_rgba(92,41,25,0.12)]">
            <Icon className="text-[22px]" name="local_fire_department" />
          </span>
          Seblak Rika
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-bold text-[var(--sr-muted)] transition-colors hover:bg-[#fff0ee] hover:text-[var(--sr-primary)]",
                  isActive && "bg-[var(--sr-primary)] text-white hover:bg-[var(--sr-primary)] hover:text-white",
                )
              }
              key={item.path}
              to={item.path}
            >
              <Icon className="text-[20px]" name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
