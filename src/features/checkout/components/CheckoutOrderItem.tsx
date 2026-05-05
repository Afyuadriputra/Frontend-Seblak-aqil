import { Box, IconButton, Paper, Stack, Typography } from "@mui/material";

import { Icon } from "../../../components/ui/Icon";
import { formatRupiah } from "../../../lib/utils";
import { useCartStore } from "../../cart/store";

type CartItem = ReturnType<typeof useCartStore.getState>["items"][number];

type CheckoutOrderItemProps = {
  item: CartItem;
  onRemoveItem: (productId: CartItem["product"]["id"]) => void;
  onSetQuantity: (
    productId: CartItem["product"]["id"],
    quantity: number,
  ) => void;
};

export function CheckoutOrderItem({
  item,
  onRemoveItem,
  onSetQuantity,
}: CheckoutOrderItemProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        gap: { xs: 1.5, md: 2 },
        p: { xs: 0.5, md: 1 },
        borderRadius: 4,
        bgcolor: "rgba(255,255,255,0.7)",
        transition: "background-color 180ms ease, transform 180ms ease",
        "&:hover": {
          bgcolor: "var(--sr-container-low)",
        },
      }}
    >
      <Box
        sx={{
          width: { xs: 64, md: 96 },
          height: { xs: 64, md: 96 },
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: 4,
          bgcolor: "var(--sr-container)",
          color: "var(--sr-outline)",
          boxShadow: "inset 0 0 0 1px var(--sr-variant)",
        }}
      >
        <Icon
          className="text-[24px] md:text-[28px]"
          name={
            item.product.nama_produk.toLowerCase().includes("teh")
              ? "local_drink"
              : "restaurant"
          }
        />
      </Box>

      <Stack
        spacing={1}
        sx={{
          flex: 1,
          minWidth: 0,
          justifyContent: "space-between",
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="h2"
              className="sr-display line-clamp-1 md:line-clamp-2"
              sx={{
                fontSize: { xs: 14, md: 18 },
                lineHeight: 1.25,
                fontWeight: 900,
                letterSpacing: "-0.01em",
                color: "#1c1c19",
              }}
            >
              {item.product.nama_produk}
            </Typography>

            <Typography
              sx={{
                mt: 0.25,
                fontSize: { xs: 11, md: 12 },
                lineHeight: 1.4,
                fontWeight: 700,
                color: "var(--sr-muted)",
              }}
            >
              Level 3, catatan opsional
            </Typography>
          </Box>

          {/* UX: Fitts's Law — tombol hapus minimum 44x44px. */}
          <IconButton
            aria-label={`Hapus ${item.product.nama_produk}`}
            onClick={() => onRemoveItem(item.product.id)}
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: 3,
              color: "var(--sr-error)",
              transition: "background-color 180ms ease, transform 160ms ease",
              "&:hover": {
                bgcolor: "var(--sr-primary-soft)",
              },
              "&:active": {
                transform: "scale(0.95)",
              },
            }}
          >
            <Icon className="text-[20px]" name="delete" />
          </IconButton>
        </Stack>

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            className="sr-display"
            sx={{
              fontSize: { xs: 14, md: 18 },
              lineHeight: 1.1,
              fontWeight: 900,
              color: "var(--sr-primary)",
            }}
          >
            {formatRupiah(item.product.harga)}
          </Typography>

          <Paper
            elevation={0}
            sx={{
              display: "flex",
              alignItems: "center",
              minHeight: { xs: 40, md: 44 },
              p: 0.25,
              borderRadius: 999,
              border: "1px solid var(--sr-variant)",
              bgcolor: "var(--sr-container-low)",
            }}
          >
            {/* UX: Fitts's Law — kontrol kuantitas tetap nyaman disentuh. */}
            <IconButton
              aria-label={`Kurangi ${item.product.nama_produk}`}
              onClick={() => onSetQuantity(item.product.id, item.quantity - 1)}
              sx={{
                width: { xs: 40, md: 44 },
                height: { xs: 36, md: 40 },
                borderRadius: 999,
                color: "var(--sr-muted)",
                transition: "background-color 180ms ease, transform 160ms ease",
                "&:hover": {
                  bgcolor: "white",
                  color: "#1c1c19",
                },
                "&:active": {
                  transform: "scale(0.95)",
                },
              }}
            >
              <Icon className="text-[18px]" name="remove" />
            </IconButton>

            <Typography
              className="sr-display"
              sx={{
                minWidth: { xs: 28, md: 32 },
                px: 0.5,
                textAlign: "center",
                fontSize: { xs: 12, md: 14 },
                fontWeight: 900,
                color: "#1c1c19",
              }}
            >
              {item.quantity}
            </Typography>

            <IconButton
              aria-label={`Tambah ${item.product.nama_produk}`}
              onClick={() => onSetQuantity(item.product.id, item.quantity + 1)}
              sx={{
                width: { xs: 40, md: 44 },
                height: { xs: 36, md: 40 },
                borderRadius: 999,
                color: "var(--sr-green)",
                transition: "background-color 180ms ease, transform 160ms ease",
                "&:hover": {
                  bgcolor: "white",
                  color: "var(--sr-green-soft)",
                },
                "&:active": {
                  transform: "scale(0.95)",
                },
              }}
            >
              <Icon className="text-[18px]" name="add" />
            </IconButton>
          </Paper>
        </Stack>
      </Stack>
    </Paper>
  );
}