import { Badge, Button, Paper, Stack, Typography } from "@mui/material";

import { formatRupiah } from "../../../lib/utils";

type CheckoutMobileBarProps = {
  totalItems: number;
  grandTotal: number;
  isPending: boolean;
  onSubmit: () => void;
};

export function CheckoutMobileBar({
  totalItems,
  grandTotal,
  isPending,
  onSubmit,
}: CheckoutMobileBarProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "fixed",
        left: 0,
        bottom: 80,
        zIndex: 40,
        display: { xs: "block", md: "none" },
        width: "100%",
        borderTop: "1px solid var(--sr-variant)",
        bgcolor: "rgba(255,255,255,0.95)",
        px: 2,
        pt: 1.5,
        pb: "calc(12px + env(safe-area-inset-bottom, 0px))",
        boxShadow: "0 -12px 30px -22px rgba(0,0,0,0.45)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography className="sr-caption">Total Pembayaran</Typography>

        <Badge
          badgeContent={totalItems}
          color="error"
          sx={{
            "& .MuiBadge-badge": {
              bgcolor: "var(--sr-primary)",
              color: "white",
              fontWeight: 900,
            },
          }}
        >
          <Typography
            className="sr-display"
            sx={{
              textAlign: "right",
              fontSize: 18,
              lineHeight: 1.1,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "var(--sr-primary)",
              pr: totalItems > 0 ? 0.75 : 0,
            }}
          >
            {formatRupiah(grandTotal)}
          </Typography>
        </Badge>
      </Stack>

      {/* UX: Safe area + error prevention — CTA aman dari home indicator dan tetap memicu toast validasi. */}
      <Button
        fullWidth
        disableElevation
        variant="contained"
        disabled={isPending}
        onClick={onSubmit}
        sx={{
          minHeight: 44,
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