import {
  Box,
  FormControlLabel,
  Paper,
  Radio,
  Stack,
  Typography,
} from "@mui/material";

import { Icon } from "../../../components/ui/Icon";
import { resolveAssetUrl } from "../../../lib/utils";
import type { getPaymentMethods } from "../api";

type PaymentMethod = Awaited<ReturnType<typeof getPaymentMethods>>[number];

type CheckoutPaymentMethodItemProps = {
  method: PaymentMethod;
  active: boolean;
  onSelectMethod: (methodId: number) => void;
};

export function CheckoutPaymentMethodItem({
  method,
  active,
  onSelectMethod,
}: CheckoutPaymentMethodItemProps) {
  const isQris = method.tipe_metode === "qris";
  const qrUrl = resolveAssetUrl(method.gambar_qr);
  const transferInfo =
    method.tipe_metode === "transfer_bank"
      ? `${method.nama_bank ?? "-"} • ${method.nomor_rekening ?? "-"}`
      : method.gambar_qr
        ? "QR tersedia"
        : "QR belum tersedia";

  return (
    <Paper
      component="label"
      elevation={0}
      sx={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 1.5,
        minHeight: { xs: 48, md: 64 },
        px: { xs: 1.5, md: 1.5 },
        py: { xs: 1, md: 1.5 },
        borderRadius: 4,
        cursor: "pointer",
        border: "1px solid",
        borderColor: active ? "var(--sr-primary)" : "var(--sr-variant)",
        bgcolor: active
          ? "color-mix(in srgb, var(--sr-primary-container) 10%, transparent)"
          : "rgba(255,255,255,0.6)",
        transform: active ? "scale(1.01)" : "scale(1)",
        boxShadow: active ? "0 14px 34px -30px rgba(0,0,0,0.55)" : "none",
        transition:
          "background-color 180ms ease, border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          bgcolor: active
            ? "color-mix(in srgb, var(--sr-primary-container) 10%, transparent)"
            : "var(--sr-container-low)",
        },
        "&:active": {
          transform: "scale(0.99)",
        },
      }}
    >
      <Stack
        direction="row"
        spacing={{ xs: 1.25, md: 1.5 }}
        sx={{
          alignItems: "flex-start",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            width: { xs: 36, md: 44 },
            height: { xs: 36, md: 44 },
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: { xs: 2.5, md: 3 },
            bgcolor: active
              ? "var(--sr-primary-soft)"
              : "var(--sr-container-low)",
            color: active ? "var(--sr-primary)" : "var(--sr-muted)",
            transition: "background-color 180ms ease, color 180ms ease",
          }}
        >
          <Icon
            className="text-[20px] md:text-[22px]"
            filled={active}
            name={method.tipe_metode === "qris" ? "qr_code_2" : "account_balance"}
          />
        </Box>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            sx={{
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontSize: 14,
              fontWeight: 900,
              color: "#1c1c19",
            }}
          >
            {method.nama_metode}
          </Typography>

          <Typography
            sx={{
              mt: 0.25,
              overflowWrap: "anywhere",
              fontSize: 12,
              fontWeight: 800,
              lineHeight: 1.45,
              color: "var(--sr-muted)",
            }}
          >
            {transferInfo}
          </Typography>

          {method.tipe_metode === "transfer_bank" ? (
            <Typography
              sx={{
                mt: 0.25,
                overflowWrap: "anywhere",
                fontSize: 11.5,
                fontWeight: 700,
                lineHeight: 1.45,
                color: "var(--sr-outline)",
              }}
            >
              a.n. {method.nama_pemilik_rekening ?? "-"}
            </Typography>
          ) : null}
        </Box>
      </Stack>

      <FormControlLabel
        sx={{
          m: 0,
          "& .MuiFormControlLabel-label": {
            display: "none",
          },
        }}
        control={
          <Radio
            checked={active}
            name="payment"
            onChange={() => onSelectMethod(method.id)}
            sx={{
              p: 0.5,
              color: "var(--sr-muted)",
              "&.Mui-checked": {
                color: "var(--sr-primary)",
              },
            }}
          />
        }
        label=""
      />

      {active && isQris && qrUrl ? (
        <Box
          sx={{
            gridColumn: "1 / -1",
            display: "flex",
            justifyContent: "center",
            pt: 0.5,
          }}
        >
          <Box
            component="img"
            alt={`QRIS ${method.nama_metode}`}
            src={qrUrl}
            loading="lazy"
            sx={{
              width: { xs: 148, md: 180 },
              height: { xs: 148, md: 180 },
              objectFit: "contain",
              borderRadius: 3,
              border: "1px solid var(--sr-variant)",
              bgcolor: "white",
              p: 1,
            }}
          />
        </Box>
      ) : null}
    </Paper>
  );
}
