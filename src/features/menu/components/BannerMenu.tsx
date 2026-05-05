import { Badge, Box, Button, Paper, Stack, Typography } from "@mui/material";

import { Icon } from "../../../components/ui/Icon";

type BannerMenuProps = {
  totalItems: number;
  onCartClick: () => void;
};

export function BannerMenu({ totalItems, onCartClick }: BannerMenuProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: {
          xs: 4,
          md: 6,
        },
        border: "1px solid rgba(93, 82, 74, 0.12)",
        bgcolor: "rgba(255, 252, 247, 0.82)",
        boxShadow: "0 24px 80px -60px rgba(58, 43, 35, 0.58)",
        backdropFilter: "blur(18px)",
        "&::before": {
          content: '""',
          position: "absolute",
          width: {
            xs: 180,
            md: 280,
          },
          height: {
            xs: 180,
            md: 280,
          },
          right: {
            xs: -90,
            md: -70,
          },
          top: {
            xs: -80,
            md: -110,
          },
          borderRadius: "50%",
          bgcolor: "rgba(136, 113, 96, 0.10)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: {
            xs: 120,
            md: 190,
          },
          height: {
            xs: 120,
            md: 190,
          },
          right: {
            xs: 32,
            md: 92,
          },
          bottom: {
            xs: -72,
            md: -96,
          },
          borderRadius: "50%",
          bgcolor: "rgba(186, 167, 148, 0.16)",
          pointerEvents: "none",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          p: {
            xs: 2.5,
            sm: 3,
            md: 4,
            lg: 4.5,
          },
        }}
      >
        <Stack
          direction={{
            xs: "column",
            md: "row",
          }}
          spacing={{
            xs: 2.25,
            md: 4,
          }}
          sx={{
            alignItems: {
              xs: "stretch",
              md: "center",
            },
            justifyContent: "space-between",
          }}
        >
          <Stack
            spacing={{
              xs: 1.25,
              md: 1.5,
            }}
            sx={{
              maxWidth: {
                xs: "100%",
                md: 620,
              },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: 1,
                px: 1.5,
                py: 0.75,
                borderRadius: 999,
                border: "1px solid rgba(93, 82, 74, 0.12)",
                bgcolor: "rgba(255, 255, 255, 0.58)",
                color: "rgba(68, 58, 51, 0.72)",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  bgcolor: "rgba(93, 82, 74, 0.08)",
                }}
              >
                <Icon className="text-[16px]" name="restaurant_menu" />
              </Box>

              <Typography
                variant="caption"
                sx={{
                  lineHeight: 1,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Menu Cepat
              </Typography>
            </Box>

            <Box>
              <Typography
                className="sr-display"
                component="h1"
                sx={{
                  maxWidth: 680,
                  fontSize: {
                    xs: 32,
                    sm: 38,
                    md: 48,
                    lg: 54,
                  },
                  lineHeight: {
                    xs: 1.06,
                    md: 1.02,
                  },
                  fontWeight: 950,
                  color: "#2b2521",
                  letterSpacing: {
                    xs: "-0.045em",
                    md: "-0.06em",
                  },
                }}
              >
                Mau makan apa hari ini?
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mt: {
                    xs: 1.25,
                    md: 1.5,
                  },
                  maxWidth: 520,
                  color: "rgba(68, 58, 51, 0.68)",
                  fontSize: {
                    xs: 14,
                    sm: 15,
                    md: 16,
                  },
                  lineHeight: 1.65,
                  fontWeight: 650,
                }}
              >
                Pilih menu favorit, tambah ke keranjang, lalu checkout dengan
                alur yang cepat dan mudah.
              </Typography>
            </Box>
          </Stack>

          <Stack
            spacing={1.25}
            sx={{
              alignItems: {
                xs: "stretch",
                md: "flex-end",
              },
              minWidth: {
                xs: "100%",
                md: 220,
              },
            }}
          >
            <Badge
              badgeContent={totalItems}
              color="default"
              sx={{
                alignSelf: {
                  xs: "stretch",
                  md: "flex-end",
                },
                "& .MuiBadge-badge": {
                  minWidth: 22,
                  height: 22,
                  px: 0.75,
                  fontSize: 12,
                  fontWeight: 950,
                  color: "#fffaf5",
                  bgcolor: "#6f4f3f",
                  border: "2px solid #fffaf5",
                  boxShadow: "0 8px 20px -10px rgba(58, 43, 35, 0.58)",
                },
              }}
            >
              <Button
                fullWidth
                variant="contained"
                disableElevation
                onClick={onCartClick}
                disabled={totalItems === 0}
                startIcon={<Icon name="shopping_cart" />}
                sx={{
                  minHeight: {
                    xs: 52,
                    md: 54,
                  },
                  px: {
                    xs: 2.5,
                    md: 3,
                  },
                  borderRadius: 999,
                  textTransform: "none",
                  fontSize: 15,
                  fontWeight: 950,
                  letterSpacing: "-0.01em",
                  color: "#fffaf5",
                  bgcolor: "#5f4a3f",
                  boxShadow: "0 18px 36px -24px rgba(58, 43, 35, 0.78)",
                  "&:hover": {
                    bgcolor: "#4d3d35",
                    boxShadow: "0 20px 44px -26px rgba(58, 43, 35, 0.82)",
                  },
                  "&:active": {
                    transform: "scale(0.985)",
                  },
                  "&.Mui-disabled": {
                    color: "rgba(68, 58, 51, 0.42)",
                    bgcolor: "rgba(93, 82, 74, 0.12)",
                    boxShadow: "none",
                  },
                }}
              >
                Keranjang
              </Button>
            </Badge>

            <Typography
              variant="caption"
              sx={{
                display: {
                  xs: "none",
                  md: "block",
                },
                maxWidth: 220,
                textAlign: "right",
                color: "rgba(68, 58, 51, 0.52)",
                fontWeight: 750,
                lineHeight: 1.5,
              }}
            >
              {totalItems > 0
                ? `${totalItems} item siap dilanjutkan ke pembayaran.`
                : "Tambahkan menu dulu untuk mulai checkout."}
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}