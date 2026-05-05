import { Box, Paper, Stack, TextField, Typography } from "@mui/material";

import { Icon } from "../../../components/ui/Icon";

export type CheckoutFormValues = {
  alamat: string;
  catatan: string;
  nama_pelanggan: string;
  no_telepon: string;
};

type CheckoutDeliveryFormProps = {
  form: CheckoutFormValues;
  onUpdateField: (field: keyof CheckoutFormValues, value: string) => void;
};

export function CheckoutDeliveryForm({
  form,
  onUpdateField,
}: CheckoutDeliveryFormProps) {
  const fieldSx = {
    "& .MuiInputBase-root": {
      minHeight: { xs: 44, md: 48 },
      borderRadius: 3,
      bgcolor: "white",
      fontSize: 14,
      fontWeight: 700,
      color: "#1c1c19",
      transition: "box-shadow 180ms ease, border-color 180ms ease",
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--sr-variant)",
    },
    "& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--sr-primary)",
    },
    "& .MuiInputBase-root.Mui-focused": {
      boxShadow: "0 0 0 3px var(--sr-primary-soft)",
    },
    "& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--sr-primary)",
      borderWidth: 1,
    },
    "& .MuiInputBase-input::placeholder": {
      color: "var(--sr-muted)",
      opacity: 0.8,
    },
  };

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
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: { xs: 40, md: 44 },
            height: { xs: 40, md: 44 },
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 3,
            bgcolor: "var(--sr-primary-soft)",
            color: "var(--sr-primary)",
          }}
        >
          <Icon filled name="location_on" />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography className="sr-caption" sx={{ mb: 0.25 }}>
            Alamat tujuan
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
            Informasi Pengiriman
          </Typography>
        </Box>
      </Stack>

      {/* UX: Compact mobile — field 2 kolom untuk mengurangi panjang halaman. */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: { xs: 1.25, md: 2 },
        }}
      >
        <Stack spacing={0.75}>
          <Typography className="sr-caption">Nama</Typography>
          <TextField
            fullWidth
            hiddenLabel
            onChange={(event) =>
              onUpdateField("nama_pelanggan", event.target.value)
            }
            placeholder="Nama"
            type="text"
            value={form.nama_pelanggan}
            size="small"
            sx={fieldSx}
          />
        </Stack>

        <Stack spacing={0.75}>
          <Typography className="sr-caption">WhatsApp</Typography>
          <TextField
            fullWidth
            hiddenLabel
            onChange={(event) =>
              onUpdateField("no_telepon", event.target.value)
            }
            placeholder="081234..."
            type="tel"
            value={form.no_telepon}
            size="small"
            sx={fieldSx}
          />
        </Stack>

        <Stack spacing={0.75} sx={{ gridColumn: "span 2" }}>
          <Typography className="sr-caption">Alamat Lengkap</Typography>
          <TextField
            fullWidth
            hiddenLabel
            multiline
            minRows={2}
            maxRows={2}
            onChange={(event) => onUpdateField("alamat", event.target.value)}
            placeholder="Jalan, nomor rumah, RT/RW, patokan..."
            value={form.alamat}
            size="small"
            sx={{
              ...fieldSx,
              "& .MuiInputBase-root": {
                minHeight: { xs: 72, md: 112 },
                alignItems: "flex-start",
                borderRadius: 3,
                bgcolor: "white",
                fontSize: 14,
                fontWeight: 700,
                color: "#1c1c19",
              },
            }}
          />
        </Stack>

        <Stack spacing={0.75} sx={{ gridColumn: "span 2" }}>
          <Typography className="sr-caption">Catatan Opsional</Typography>
          <TextField
            fullWidth
            hiddenLabel
            onChange={(event) => onUpdateField("catatan", event.target.value)}
            placeholder="Cth: Sambal dipisah"
            type="text"
            value={form.catatan}
            size="small"
            sx={fieldSx}
          />
        </Stack>
      </Box>
    </Paper>
  );
}