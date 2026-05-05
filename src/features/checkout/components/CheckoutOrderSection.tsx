import { Link } from "react-router-dom";
import { Box, Chip, Paper, Stack, Typography } from "@mui/material";

import { routes } from "../../../constants/routes";
import { useCartStore } from "../../cart/store";
import { CheckoutOrderItem } from "./CheckoutOrderItem";

type CartItem = ReturnType<typeof useCartStore.getState>["items"][number];

type CheckoutOrderSectionProps = {
  items: CartItem[];
  totalItems: number;
  onRemoveItem: (productId: CartItem["product"]["id"]) => void;
  onSetQuantity: (
    productId: CartItem["product"]["id"],
    quantity: number,
  ) => void;
};

export function CheckoutOrderSection({
  items,
  totalItems,
  onRemoveItem,
  onSetQuantity,
}: CheckoutOrderSectionProps) {
  return (
    <Paper
      component="section"
      elevation={0}
      className="sr-card"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 1.5, md: 2.5 },
        p: { xs: 1.5, md: 3 },
        borderRadius: 4,
        boxShadow: "0 18px 50px -38px rgba(0,0,0,0.38)",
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
        <Box sx={{ minWidth: 0 }}>
          <Typography className="sr-caption" sx={{ mb: 0.25 }}>
            Checkout
          </Typography>

          <Typography
            component="h1"
            className="sr-display"
            sx={{
              fontSize: { xs: 18, md: 24 },
              lineHeight: 1.1,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "#1c1c19",
            }}
          >
            Pesanan Anda
          </Typography>
        </Box>

        <Chip
          label={`${totalItems} item`}
          size="small"
          sx={{
            flexShrink: 0,
            height: 28,
            borderRadius: 999,
            bgcolor: "var(--sr-container-low)",
            color: "var(--sr-muted)",
            fontSize: 12,
            fontWeight: 900,
          }}
        />
      </Stack>

      {items.length ? (
        // UX: Compact mobile — list pesanan dibatasi agar halaman utama tidak panjang.
        <Stack
          spacing={{ xs: 1.5, md: 2.5 }}
          sx={{
            maxHeight: { xs: 188, md: "none" },
            overflowY: { xs: "auto", md: "visible" },
            pr: { xs: 0.5, md: 0 },
          }}
        >
          {items.map((item) => (
            <CheckoutOrderItem
              key={item.product.id}
              item={item}
              onRemoveItem={onRemoveItem}
              onSetQuantity={onSetQuantity}
            />
          ))}
        </Stack>
      ) : (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            bgcolor: "var(--sr-container-low)",
            p: 2,
            color: "var(--sr-muted)",
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.6,
          }}
        >
          Keranjang kosong.{" "}
          <Box
            component={Link}
            to={routes.home}
            sx={{
              color: "var(--sr-primary)",
              fontWeight: 900,
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            Pilih menu dulu.
          </Box>
        </Paper>
      )}
    </Paper>
  );
}