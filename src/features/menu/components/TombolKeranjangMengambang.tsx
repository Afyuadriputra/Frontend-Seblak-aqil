import { Badge, Box, Button, Fade, Paper, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

import { Icon } from "../../../components/ui/Icon";
import { formatRupiah } from "../../../lib/utils";

type TombolKeranjangMengambangProps = {
  totalItems: number;
  totalPrice: number;
  onCheckout: () => void;
};

export function TombolKeranjangMengambang({
  totalItems,
  totalPrice,
  onCheckout,
}: TombolKeranjangMengambangProps) {
  return (
    <Fade in={totalItems > 0} timeout={180}>
      <Box
        sx={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: { xs: 88, sm: 96, md: 24 },
          zIndex: 40,
          px: { xs: 2, sm: 3, md: 2 },
          pointerEvents: totalItems > 0 ? "auto" : "none",
        }}
      >
        <Paper
          elevation={0}
          sx={{
            mx: "auto",
            width: "100%",
            maxWidth: { xs: "100%", sm: 520 },
            borderRadius: { xs: 3.5, sm: 4 },
            overflow: "hidden",
            bgcolor: "#ba1a20",
            color: "white",
            boxShadow: {
              xs: "0 18px 44px -24px rgba(0,0,0,0.7)",
              md: "0 24px 60px -28px rgba(0,0,0,0.65)",
            },
          }}
        >
          <Button
            fullWidth
            onClick={onCheckout}
            aria-label={`Lanjut bayar ${totalItems} item dengan total ${formatRupiah(
              totalPrice
            )}`}
            sx={{
              // UX: Fitts's Law — CTA utama dibuat tinggi dan mudah dijangkau ibu jari.
              minHeight: { xs: 72, sm: 76 },
              justifyContent: "space-between",
              alignItems: "center",
              gap: { xs: 1.5, sm: 2 },
              p: { xs: 1.5, sm: 2 },
              textTransform: "none",
              color: "white",
              borderRadius: 0,
              transition:
                "background-color 180ms ease, transform 160ms ease, box-shadow 180ms ease",
              "&:hover": {
                bgcolor: "#9f151a",
              },
              "&:active": {
                transform: "scale(0.99)",
              },
              "&.Mui-focusVisible": {
                outline: "3px solid",
                outlineColor: alpha("#ffffff", 0.45),
                outlineOffset: -3,
              },
            }}
          >
            {/* UX: Gestalt proximity — ikon, jumlah item, dan harga dikelompokkan sebagai ringkasan keranjang. */}
            <Stack
              direction="row"
              spacing={{ xs: 1.25, sm: 1.5 }}
              sx={{
                alignItems: "center",
                minWidth: 0,
                flex: "1 1 auto",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  // UX: Fitts's Law — area ikon minimum 44x44px untuk mobile touch target.
                  width: { xs: 44, sm: 48 },
                  height: { xs: 44, sm: 48 },
                  flex: "0 0 auto",
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.16)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
                }}
              >
                <Badge
                  badgeContent={totalItems}
                  color="error"
                  max={99}
                  sx={{
                    "& .MuiBadge-badge": {
                      minWidth: 20,
                      height: 20,
                      px: 0.5,
                      bgcolor: "white",
                      color: "#ba1a20",
                      fontSize: 11,
                      lineHeight: 1,
                      fontWeight: 900,
                      boxShadow: "0 4px 12px -8px rgba(0,0,0,0.7)",
                    },
                  }}
                >
                  <Icon name="shopping_bag" />
                </Badge>
              </Box>

              {/* UX: Information architecture — harga dibuat paling dominan dalam ringkasan. */}
              <Box
                sx={{
                  minWidth: 0,
                  textAlign: "left",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    color: "var(--sr-primary-dim)",
                    fontSize: { xs: 12, sm: 13 },
                    fontWeight: 800,
                    lineHeight: 1.25,
                    letterSpacing: "0.01em",
                  }}
                >
                  {totalItems} item terpilih
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    mt: 0.25,
                    color: "white",
                    fontSize: { xs: 17, sm: 18 },
                    fontWeight: 900,
                    lineHeight: 1.25,
                    letterSpacing: "-0.015em",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {formatRupiah(totalPrice)}
                </Typography>
              </Box>
            </Stack>

            {/* UX: Hick's Law — CTA dibuat sederhana, hanya satu aksi utama. */}
            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                alignItems: "center",
                justifyContent: "flex-end",
                flex: "0 0 auto",
                minHeight: 44,
                pl: { xs: 1, sm: 1.5 },
              }}
            >
              <Typography
                sx={{
                  display: { xs: "none", sm: "block" },
                  color: "white",
                  fontSize: 14,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                Lanjut Bayar
              </Typography>

              <Typography
                sx={{
                  display: { xs: "block", sm: "none" },
                  color: "white",
                  fontSize: 14,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                Bayar
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 24,
                  height: 24,
                  flex: "0 0 auto",
                }}
              >
                <Icon name="chevron_right" />
              </Box>
            </Stack>
          </Button>
        </Paper>
      </Box>
    </Fade>
  );
}