import { Link, NavLink } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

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
    <Box
      component="header"
      className={cn(compact && "hidden md:block")}
      sx={{
        position: "fixed",
        insetInline: 0,
        top: 0,
        zIndex: 70,
        height: { xs: 64, md: 64 },
        borderBottom: "1px solid #e4d8d2",
        bgcolor: "rgba(255,252,247,0.96)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        boxShadow: "0 10px 30px -28px rgba(92,41,25,0.45)",
      }}
    >
      <Stack
        direction="row"
        sx={{
          mx: "auto",
          width: "min(calc(100% - 32px), 1120px)",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {/* UX: Content choreography — brand remains first and immediately recognizable on mobile. */}
        <Stack
          component={Link}
          to={routes.home}
          aria-label="Seblak Rika - kembali ke menu"
          direction="row"
          className="sr-display"
          sx={{
            alignItems: "center",
            gap: 1.25,
            minHeight: 44,
            minWidth: 0,
            color: "var(--sr-primary)",
            textDecoration: "none",
            whiteSpace: "nowrap",
            borderRadius: 2,
            transition:
              "background-color 180ms ease, transform 160ms ease, color 180ms ease",
            "&:hover": {
              color: "var(--sr-primary)",
            },
            "&:active": {
              transform: "scale(0.99)",
            },
            "&:focus-visible": {
              outline: "3px solid",
              outlineColor: alpha("#ba1a20", 0.32),
              outlineOffset: 4,
            },
          }}
        >
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              // UX: Fitts's Law — logo link has a comfortable 44px touch target.
              width: 44,
              height: 44,
              flex: "0 0 44px",
              borderRadius: 2.25,
              bgcolor: "var(--sr-primary)",
              color: "white",
              boxShadow: "0 10px 28px rgba(92,41,25,0.12)",
            }}
          >
            <Icon className="text-[22px]" name="local_fire_department" />
          </Box>

          <Typography
            component="span"
            sx={{
              display: "block",
              color: "inherit",
              fontSize: { xs: 20, md: 21 },
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: "-0.01em",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Seblak Rika
          </Typography>
        </Stack>

        {/* UX: Hick's Law — desktop navigation is limited to four clear primary destinations. */}
        <Stack
          component="nav"
          aria-label="Navigasi utama"
          direction="row"
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 0.75,
          }}
        >
          {navItems.map((item) => (
            <Box
              component={NavLink}
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "group",
                  isActive && "is-active",
                )
              }
              sx={{
                // UX: Fitts's Law — each nav item keeps a minimum 44px target.
                minHeight: 44,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                px: 1.75,
                borderRadius: 2,
                color: "var(--sr-muted)",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 800,
                lineHeight: 1,
                transition:
                  "background-color 180ms ease, color 180ms ease, transform 160ms ease",
                "&:hover": {
                  bgcolor: "#fff0ee",
                  color: "var(--sr-primary)",
                },
                "&:active": {
                  transform: "scale(0.98)",
                },
                "&:focus-visible": {
                  outline: "3px solid",
                  outlineColor: alpha("#ba1a20", 0.3),
                  outlineOffset: 3,
                },
                "&.is-active": {
                  bgcolor: "var(--sr-primary)",
                  color: "white",
                  boxShadow: "0 10px 24px -18px rgba(92,41,25,0.45)",
                },
                "&.is-active:hover": {
                  bgcolor: "var(--sr-primary)",
                  color: "white",
                },
              }}
            >
              {/* UX: Gestalt similarity — all nav icons share consistent sizing and alignment. */}
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 22,
                  height: 22,
                  flex: "0 0 22px",
                }}
              >
                <Icon className="text-[20px]" name={item.icon} />
              </Box>

              <Typography
                component="span"
                sx={{
                  fontSize: 14,
                  fontWeight: 800,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}