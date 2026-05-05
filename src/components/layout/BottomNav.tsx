import { NavLink } from "react-router-dom";
import { Badge, Box, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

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
    <Box
      component="nav"
      aria-label="Navigasi bawah"
      sx={{
        position: "fixed",
        insetInline: 0,
        bottom: 0,
        zIndex: 70,
        display: { xs: "grid", md: "none" },
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        alignItems: "center",
        height: "calc(76px + env(safe-area-inset-bottom, 0px))",
        px: 1.5,
        pt: 1,
        pb: "calc(8px + env(safe-area-inset-bottom, 0px))",
        borderTop: "1px solid #e4d8d2",
        bgcolor: "rgba(255,252,247,0.96)",
        boxShadow: "0 -10px 22px rgba(92,41,25,0.1)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      {navItems.map((item) => {
        const showCartIndicator =
          item.path === routes.checkout && totalItems > 0;

        return (
          <Box
            component={NavLink}
            key={item.path}
            to={item.path}
            aria-label={item.label}
            className={({ isActive }) =>
              cn("sr-display", isActive && "is-active")
            }
            sx={{
              position: "relative",
              display: "flex",
              minWidth: 0,

              // UX: Fitts's Law — setiap item nav punya target sentuh besar di mobile.
              minHeight: 56,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
              color: "#6e5751",
              textDecoration: "none",
              transition:
                "background-color 180ms ease, color 180ms ease, transform 160ms ease",
              WebkitTapHighlightColor: "transparent",
              "&:hover": {
                bgcolor: "#fff0ee",
                color: "var(--sr-primary)",
              },
              "&:active": {
                transform: "scale(0.96)",
              },
              "&:focus-visible": {
                outline: "3px solid",
                outlineColor: alpha("#ba1a20", 0.3),
                outlineOffset: 2,
              },
              "&.is-active": {
                bgcolor: "#fff0ee",
                color: "var(--sr-primary)",
              },
            }}
          >
            {/* UX: Gestalt — ikon dan label dikelompokkan konsisten untuk semua destinasi. */}
            <Stack
              spacing={0.5}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                minWidth: 0,
                width: "100%",
                px: 0.5,
              }}
            >
              <Badge
                variant="dot"
                invisible={!showCartIndicator}
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    top: 3,
                    right: 2,
                    width: 10,
                    height: 10,
                    minWidth: 10,
                    borderRadius: "50%",
                    bgcolor: "var(--sr-primary)",
                    boxShadow: "0 0 0 2px rgba(255,252,247,0.96)",
                  },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 26,
                    height: 26,
                    color: "inherit",
                  }}
                >
                  <Icon className="text-[22px]" name={item.icon} />
                </Box>
              </Badge>

              {/* UX: Hick's Law — label pendek dan konsisten agar navigasi cepat dipindai. */}
              <Typography
                component="span"
                sx={{
                  maxWidth: "100%",
                  color: "inherit",
                  fontSize: 10,
                  lineHeight: 1.1,
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}