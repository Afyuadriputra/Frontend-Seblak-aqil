import { Button, Box, Paper, Stack, Typography } from "@mui/material";

import { formatRupiah } from "../../../lib/utils";

type CheckoutSummaryCardProps = {
  totalItems: number;
  totalPrice: number;
  grandTotal: number;
  isPending: boolean;
  onSubmit: () => void;
};

export function CheckoutSummaryCard({
  totalItems,
  totalPrice,
  grandTotal,
  isPending,
  onSubmit,
}: CheckoutSummaryCardProps) {
  return (
    <Paper
      component="section"
      elevation={0}
      className="sr-card"
      sx={{
        display: { xs: "none", md: "flex" },
        position: "sticky",
        top: 80,
        flexDirection: "column",
        gap: 2.5,
        p: 2.5,
        borderRadius: 4,
        boxShadow: "0 18px 50px -38px rgba(0,0,0,0.38)",
      }}
    >
      <Box>
        <Typography className="sr-caption" sx={{ mb: 0.5 }}>
          Detail biaya
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: 16,
            lineHeight: 1.15,
            fontWeight: 900,
            color: "#1c1c19",
          }}
        >
          Ringkasan Pembayaran
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          bgcolor: "var(--sr-container-low)",
          p: 2,
          color: "var(--sr-muted)",
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
            Subtotal ({totalItems} Barang)
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 900,
              color: "#1c1c19",
            }}
          >
            {formatRupiah(totalPrice)}
          </Typography>
        </Stack>
      </Paper>

      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ fontSize: 14, fontWeight: 900, color: "#1c1c19" }}>
          Total
        </Typography>

        <Typography
          className="sr-display"
          sx={{
            textAlign: "right",
            fontSize: 24,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            color: "var(--sr-primary)",
          }}
        >
          {formatRupiah(grandTotal)}
        </Typography>
      </Stack>

      {/* UX: Error prevention — tombol tetap bisa diklik saat form belum lengkap agar toast validasi muncul. */}
      <Button
        fullWidth
        disableElevation
        variant="contained"
        disabled={isPending}
        onClick={onSubmit}
        sx={{
          minHeight: 48,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 900,
          bgcolor: "var(--sr-primary)",
          transition: "background-color 180ms ease, transform 160ms ease",
          "&:hover": {
            bgcolor: "var(--sr-primary)",
            filter: "brightness(0.95)",
          },
          "&:active": {
            transform: "scale(0.99)",
          },
          "&.Mui-disabled": {
            bgcolor: "var(--sr-variant)",
            color: "var(--sr-muted)",
          },
        }}
      >
        {isPending ? "Memproses..." : "Pesan Sekarang"}
      </Button>
    </Paper>
  );
}