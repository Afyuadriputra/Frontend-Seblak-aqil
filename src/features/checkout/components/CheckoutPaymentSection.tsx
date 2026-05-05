import { Box, Paper, Stack, Typography } from "@mui/material";

import type { getPaymentMethods } from "../api";
import { CheckoutPaymentMethodItem } from "./CheckoutPaymentMethodItem";

type PaymentMethod = Awaited<ReturnType<typeof getPaymentMethods>>[number];

type CheckoutPaymentSectionProps = {
  paymentMethods: PaymentMethod[];
  selectedMethodId: number | null;
  selectedPaymentId: number;
  onSelectMethod: (methodId: number) => void;
};

export function CheckoutPaymentSection({
  paymentMethods,
  selectedMethodId,
  selectedPaymentId,
  onSelectMethod,
}: CheckoutPaymentSectionProps) {
  return (
    <Paper
      component="section"
      elevation={0}
      className="sr-card"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        p: { xs: 1.5, md: 2.5 },
        borderRadius: 4,
        boxShadow: "0 18px 50px -38px rgba(0,0,0,0.38)",
      }}
    >
      <Box>
        <Typography className="sr-caption" sx={{ mb: 0.25 }}>
          Pilih salah satu
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: 14, md: 16 },
            lineHeight: 1.15,
            fontWeight: 900,
            color: "#1c1c19",
          }}
        >
          Metode Pembayaran
        </Typography>
      </Box>

      {paymentMethods.length ? (
        <Stack spacing={{ xs: 1, md: 1.5 }}>
          {paymentMethods.map((method, index) => {
            const active =
              selectedPaymentId === method.id ||
              (!selectedMethodId && index === 0);

            return (
              <CheckoutPaymentMethodItem
                key={method.id}
                method={method}
                active={active}
                onSelectMethod={onSelectMethod}
              />
            );
          })}
        </Stack>
      ) : (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            bgcolor: "var(--sr-container-low)",
            p: 1.5,
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.6,
            color: "var(--sr-muted)",
          }}
        >
          Metode pembayaran aktif belum tersedia.
        </Paper>
      )}
    </Paper>
  );
}