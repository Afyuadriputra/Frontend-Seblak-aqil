import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Icon } from "../components/ui/Icon";
import { trackOrder } from "../features/order/api";
import { normalizeApiError } from "../lib/apiClient";
import { formatRupiah, formatTanggal } from "../lib/utils";

const textFieldSx = {
  "& .MuiInputBase-root": {
    minHeight: 44,
    borderRadius: 3,
    bgcolor: "white",
    color: "#1c1c19",
    fontSize: 14,
    fontWeight: 700,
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
    opacity: 0.85,
  },
};

const cardSx = {
  borderRadius: { xs: 3, md: 4 },
  overflow: "hidden",
};

const LacakPesanan = () => {
  const [kodePesanan, setKodePesanan] = useState("");
  const [noTelepon, setNoTelepon] = useState("");

  const trackMutation = useMutation({
    mutationFn: () =>
      trackOrder({
        kode_pesanan: kodePesanan.trim(),
        no_telepon: noTelepon.trim(),
      }),
    onError: (error) => {
      const normalized = normalizeApiError(error);
      toast.error(
        normalized.status === 400 || normalized.status === 404 || normalized.status === 422
          ? "Pesanan tidak ditemukan atau data tidak sesuai"
          : normalized.message,
      );
    },
  });

  const order = trackMutation.data;
  const timeline = order?.timeline ? [...order.timeline].reverse() : [];

  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: 960,
        px: { xs: 1.5, sm: 2, md: 0 },
        pt: { xs: 1, md: 2 },
        pb: { xs: 10, md: 3 },
        overflowX: "hidden",
      }}
    >
      <Paper
        component="section"
        elevation={0}
        sx={{
          ...cardSx,
          position: "relative",
          mb: { xs: 1.5, md: 2 },
          minHeight: { xs: 92, md: 148 },
          border: "1px solid var(--sr-variant)",
          bgcolor: "var(--sr-container)",
          p: { xs: 1.5, md: 3 },
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top left, rgba(175,16,26,0.16), transparent 60%), linear-gradient(135deg,#f0ede8,#fcf9f4)",
            opacity: 0.9,
          }}
        />

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            minWidth: 0,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              component="h1"
              className="sr-display"
              sx={{
                mb: 0.25,
                fontSize: { xs: 21, md: 32 },
                lineHeight: 1.1,
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#1c1c19",
              }}
            >
              Lacak Pesanan
            </Typography>

            <Typography
              sx={{
                maxWidth: 420,
                fontSize: { xs: 12.5, md: 15 },
                lineHeight: 1.4,
                fontWeight: 700,
                color: "var(--sr-muted)",
              }}
            >
              Pantau status pesanan kamu secara cepat.
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: 44, md: 64 },
              height: { xs: 44, md: 64 },
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              borderRadius: { xs: 3, md: 4 },
              bgcolor: "var(--sr-primary-soft)",
              color: "var(--sr-primary)",
            }}
          >
            <Icon
              className="text-[26px] md:text-[36px]"
              filled
              name="local_shipping"
            />
          </Box>
        </Stack>
      </Paper>

      <Paper
        component="section"
        elevation={0}
        className="sr-card"
        sx={{
          ...cardSx,
          mb: { xs: 1.5, md: 2 },
          p: { xs: 1.5, md: 2.5 },
          boxShadow: "0 18px 50px -40px rgba(0,0,0,0.42)",
        }}
      >
        <Box
          component="form"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr auto",
            },
            gap: { xs: 1.25, md: 1.5 },
            alignItems: "end",
          }}
        >
          <Stack spacing={0.75} sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 12,
                lineHeight: 1,
                fontWeight: 900,
                color: "#1c1c19",
              }}
            >
              Kode Pesanan
            </Typography>

            <TextField
              fullWidth
              hiddenLabel
              size="small"
              onChange={(event) => setKodePesanan(event.target.value)}
              placeholder="Masukkan kode"
              type="text"
              value={kodePesanan}
              sx={textFieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon
                        className="text-[19px] text-[var(--sr-outline)]"
                        name="receipt_long"
                      />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Stack>

          <Stack spacing={0.75} sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 12,
                lineHeight: 1,
                fontWeight: 900,
                color: "#1c1c19",
              }}
            >
              Nomor WhatsApp
            </Typography>

            <TextField
              fullWidth
              hiddenLabel
              size="small"
              onChange={(event) => setNoTelepon(event.target.value)}
              placeholder="0812..."
              type="tel"
              value={noTelepon}
              sx={textFieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon
                        className="text-[19px] text-[var(--sr-outline)]"
                        name="phone"
                      />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Stack>

          <Button
            fullWidth
            disableElevation
            variant="contained"
            disabled={!kodePesanan || !noTelepon || trackMutation.isPending}
            onClick={() => trackMutation.mutate()}
            type="button"
            startIcon={<Icon className="text-[20px]" name="search" />}
            sx={{
              gridColumn: { xs: "1 / -1", md: "auto" },
              minHeight: 44,
              px: { xs: 2, md: 3 },
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 900,
              bgcolor: "var(--sr-primary)",
              whiteSpace: "nowrap",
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
            {trackMutation.isPending ? "Melacak..." : "Lacak"}
          </Button>
        </Box>
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
          },
          gap: { xs: 1.5, md: 2 },
          alignItems: "stretch",
        }}
      >
        <Paper
          component="section"
          elevation={0}
          className="sr-card"
          sx={{
            ...cardSx,
            minWidth: 0,
            p: { xs: 1.5, md: 2 },
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              minWidth: 0,
            }}
          >
            <Icon
              className="text-[18px] text-[var(--sr-outline)]"
              name="info"
            />

            <Typography
              component="h2"
              className="sr-display"
              sx={{
                fontSize: { xs: 16, md: 18 },
                lineHeight: 1.1,
                fontWeight: 900,
                color: "#1c1c19",
              }}
            >
              Detail Pesanan
            </Typography>
          </Stack>

          <Stack spacing={1}>
            {[
              ["Customer", order?.nama_pelanggan ?? "-"],
              ["Method", order?.metode_pembayaran ?? "-"],
              ["Total", order ? formatRupiah(order.total_harga) : "-"],
            ].map(([label, value], index) => (
              <Box
                key={label}
                sx={{
                  minWidth: 0,
                  display: "grid",
                  gridTemplateColumns: "minmax(82px, auto) minmax(0, 1fr)",
                  gap: 1,
                  alignItems: "center",
                  borderRadius: 2.5,
                  bgcolor: "var(--sr-container-low)",
                  px: 1.25,
                  py: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    lineHeight: 1.2,
                    fontWeight: 800,
                    color: "var(--sr-muted)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </Typography>

                <Typography
                  className={index === 2 ? "sr-display" : undefined}
                  sx={{
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    textAlign: "right",
                    fontSize: index === 2 ? { xs: 17, md: 20 } : 13,
                    lineHeight: 1.15,
                    fontWeight: 900,
                    color: index === 2 ? "var(--sr-primary)" : "#1c1c19",
                  }}
                >
                  {value}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>

        <Paper
          component="section"
          elevation={0}
          className="sr-card"
          sx={{
            ...cardSx,
            minWidth: 0,
            p: { xs: 1.5, md: 2 },
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
          }}
        >
          <Typography
            component="h2"
            className="sr-display"
            sx={{
              fontSize: { xs: 16, md: 18 },
              lineHeight: 1.1,
              fontWeight: 900,
              color: "#1c1c19",
            }}
          >
            Status Saat Ini
          </Typography>

          <Stack spacing={1}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                minWidth: 0,
                alignItems: "center",
                gap: 1,
                borderRadius: 2.5,
                bgcolor: "var(--sr-container)",
                px: 1.25,
                py: 1,
              }}
            >
              <Stack
                direction="row"
                spacing={0.75}
                sx={{
                  alignItems: "center",
                  color: "var(--sr-muted)",
                  minWidth: 0,
                }}
              >
                <Icon className="text-[17px]" name="local_fire_department" />
                <Typography
                  sx={{
                    minWidth: 0,
                    fontSize: 12,
                    fontWeight: 800,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  Kitchen
                </Typography>
              </Stack>

              <Chip
                icon={<Icon className="text-[14px]" name="pending" />}
                label={order?.status_pesanan ?? "Belum dilacak"}
                size="small"
                sx={{
                  maxWidth: 150,
                  height: 26,
                  borderRadius: 999,
                  bgcolor: "var(--sr-yellow-soft)",
                  color: "#261a00",
                  "& .MuiChip-label": {
                    px: 0.75,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontSize: 11,
                    fontWeight: 900,
                  },
                  "& .MuiChip-icon": {
                    ml: 0.75,
                    color: "#261a00",
                  },
                }}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                minWidth: 0,
                alignItems: "center",
                gap: 1,
                borderRadius: 2.5,
                bgcolor: "var(--sr-container)",
                px: 1.25,
                py: 1,
              }}
            >
              <Stack
                direction="row"
                spacing={0.75}
                sx={{
                  alignItems: "center",
                  color: "var(--sr-muted)",
                  minWidth: 0,
                }}
              >
                <Icon className="text-[17px]" name="payments" />
                <Typography
                  sx={{
                    minWidth: 0,
                    fontSize: 12,
                    fontWeight: 800,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  Payment
                </Typography>
              </Stack>

              <Chip
                icon={<Icon className="text-[14px]" name="check_circle" />}
                label={order?.status_pembayaran ?? "Belum dilacak"}
                size="small"
                sx={{
                  maxWidth: 150,
                  height: 26,
                  borderRadius: 999,
                  bgcolor: "var(--sr-green)",
                  color: "white",
                  "& .MuiChip-label": {
                    px: 0.75,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontSize: 11,
                    fontWeight: 900,
                  },
                  "& .MuiChip-icon": {
                    ml: 0.75,
                    color: "white",
                  },
                }}
              />
            </Box>
          </Stack>

          <Box
            sx={{
              mt: "auto",
              display: "flex",
              alignItems: "center",
              gap: 1,
              minWidth: 0,
              borderRadius: 2.5,
              bgcolor: "var(--sr-container-low)",
              p: 1,
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                flexShrink: 0,
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                bgcolor: "var(--sr-container-high)",
                color: "var(--sr-outline)",
              }}
            >
              <Icon className="text-[18px]" name="image" />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  fontSize: 12,
                  lineHeight: 1.2,
                  fontWeight: 900,
                  color: "#1c1c19",
                }}
              >
                {order?.bukti_pembayaran_tersedia
                  ? "Bukti Pembayaran Terunggah"
                  : "Bukti Pembayaran Belum Ada"}
              </Typography>

              <Typography
                className="sr-caption"
                sx={{
                  mt: 0.25,
                  display: "block",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {order?.kode_pesanan ?? "Lacak pesanan dulu"}
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Paper
          component="section"
          elevation={0}
          className="sr-card"
          sx={{
            ...cardSx,
            gridColumn: { xs: "auto", md: "span 2" },
            p: { xs: 1.5, md: 2.5 },
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{
              mb: 1.25,
              alignItems: "center",
              justifyContent: "space-between",
              minWidth: 0,
            }}
          >
            <Typography
              component="h2"
              className="sr-display"
              sx={{
                minWidth: 0,
                fontSize: { xs: 16, md: 18 },
                lineHeight: 1.1,
                fontWeight: 900,
                color: "#1c1c19",
              }}
            >
              Perkembangan Pesanan
            </Typography>

            <Chip
              label={`${timeline.length} update`}
              size="small"
              sx={{
                flexShrink: 0,
                height: 24,
                borderRadius: 999,
                bgcolor: "var(--sr-container-low)",
                color: "var(--sr-muted)",
                fontSize: 11,
                fontWeight: 900,
              }}
            />
          </Stack>

          <Box
            sx={{
              position: "relative",
              maxHeight: { xs: 180, md: 280 },
              overflowY: "auto",
              overflowX: "hidden",
              pl: 2.5,
              pr: 0.5,
              borderLeft: "2px solid var(--sr-container-high)",
            }}
          >
            {timeline.length === 0 ? (
              <Box sx={{ position: "relative" }}>
                <Box
                  sx={{
                    position: "absolute",
                    left: -33,
                    top: 3,
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    border: "1px solid var(--sr-outline)",
                    bgcolor: "var(--sr-container-highest)",
                    boxShadow: "0 0 0 4px white",
                  }}
                />

                <Typography
                  sx={{
                    mb: 0.5,
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#1c1c19",
                  }}
                >
                  Belum ada data timeline
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    fontWeight: 700,
                    color: "var(--sr-muted)",
                  }}
                >
                  Masukkan kode pesanan dan nomor telepon untuk melihat
                  perkembangan pesanan.
                </Typography>
              </Box>
            ) : null}

            <Stack spacing={1.5}>
              {timeline.map((item, index) => {
                const state = index === 0 ? "current" : "done";

                return (
                  <Box
                    key={item.id}
                    sx={{
                      position: "relative",
                      minWidth: 0,
                      opacity: state === "done" ? 0.72 : 1,
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        left: -33,
                        top: 3,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: "1px solid white",
                        bgcolor:
                          state === "current"
                            ? "var(--sr-primary)"
                            : "var(--sr-green)",
                        boxShadow:
                          state === "current"
                            ? "0 0 0 4px var(--sr-primary-soft)"
                            : "0 0 0 4px white",
                      }}
                    />

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        mb: 0.5,
                        alignItems: "center",
                        flexWrap: "wrap",
                        minWidth: 0,
                      }}
                    >
                      <Typography
                        sx={{
                          minWidth: 0,
                          fontSize: 13,
                          lineHeight: 1.25,
                          fontWeight: 900,
                          color: "#1c1c19",
                          textDecoration:
                            state === "done" ? "line-through" : "none",
                        }}
                      >
                        {item.judul}
                      </Typography>

                      <Chip
                        label={formatTanggal(item.waktu)}
                        size="small"
                        sx={{
                          height: 22,
                          borderRadius: 1.5,
                          bgcolor: "var(--sr-container)",
                          color: "var(--sr-muted)",
                          "& .MuiChip-label": {
                            px: 0.75,
                            fontSize: 10.5,
                            fontWeight: 800,
                          },
                        }}
                      />
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        fontWeight: 700,
                        color: "var(--sr-muted)",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.deskripsi}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default LacakPesanan;
