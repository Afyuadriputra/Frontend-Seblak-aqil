import { Badge, Box, Button, Fade, Paper, Stack, Typography } from "@mui/material";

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
    <Fade in={totalItems > 0}>
      <Box
        sx={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: { xs: 88, md: 24 },
          zIndex: 40,
          px: 2,
          pointerEvents: totalItems > 0 ? "auto" : "none",
        }}
      >
        <Paper
          elevation={0}
          sx={{
            mx: "auto",
            maxWidth: 520,
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "#ba1a20",
            color: "white",
            boxShadow: "0 24px 60px -28px rgba(0,0,0,0.65)",
          }}
        >
          <Button
            fullWidth
            onClick={onCheckout}
            sx={{
              justifyContent: "space-between",
              p: 2,
              textTransform: "none",
              color: "white",
              borderRadius: 0,
              "&:hover": {
                bgcolor: "#9f151a",
              },
              "&:active": {
                transform: "scale(0.99)",
              },
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center" }}
            >
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.16)",
                }}
              >
                <Badge
                  badgeContent={totalItems}
                  color="error"
                  sx={{
                    "& .MuiBadge-badge": {
                      bgcolor: "white",
                      color: "#ba1a20",
                      fontWeight: 900,
                    },
                  }}
                >
                  <Icon name="shopping_bag" />
                </Badge>
              </Box>

              <Box sx={{ textAlign: "left" }}>
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    color: "var(--sr-primary-dim)",
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {totalItems} item terpilih
                </Typography>

                <Typography sx={{ fontWeight: 900, lineHeight: 1.3 }}>
                  {formatRupiah(totalPrice)}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
              <Typography sx={{ fontSize: 14, fontWeight: 900 }}>
                Lanjut Bayar
              </Typography>
              <Icon name="chevron_right" />
            </Stack>
          </Button>
        </Paper>
      </Box>
    </Fade>
  );
}