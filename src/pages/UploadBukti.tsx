import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Icon } from "../components/ui/Icon";
import { uploadPaymentProof } from "../features/order/api";
import {
  ALLOWED_PAYMENT_PROOF_MIME_TYPES,
  MAX_PAYMENT_PROOF_SIZE_MB,
  validatePaymentProofFile,
} from "../features/order/uploadValidation";
import { normalizeApiError } from "../lib/apiClient";

const inputSx = {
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

const UploadBukti = () => {
  const storedOrder = localStorage.getItem("SEBLAK_LAST_ORDER");
  const storedCustomer = localStorage.getItem("SEBLAK_LAST_CUSTOMER");
  const parsedOrder = storedOrder
    ? (JSON.parse(storedOrder) as { kode_pesanan?: string })
    : null;
  const parsedCustomer = storedCustomer
    ? (JSON.parse(storedCustomer) as { no_telepon?: string })
    : null;

  const [kodePesanan, setKodePesanan] = useState(
    parsedOrder?.kode_pesanan ?? "",
  );
  const [noTelepon, setNoTelepon] = useState(
    parsedCustomer?.no_telepon ?? "",
  );
  const [file, setFile] = useState<File | null>(null);

  const uploadMutation = useMutation({
    mutationFn: () => uploadPaymentProof(kodePesanan, noTelepon, file as File),
    onError: (error) => toast.error(normalizeApiError(error).message),
    onSuccess: () => toast.success("Bukti pembayaran berhasil diunggah dan menunggu verifikasi admin."),
  });

  function handleFileChange(nextFile?: File) {
    if (!nextFile) {
      setFile(null);
      return;
    }

    const validationError = validatePaymentProofFile(nextFile);
    if (validationError) {
      setFile(null);
      toast.error(validationError);
      return;
    }

    setFile(nextFile);
  }

  return (
    <>
      <Box
        sx={{
          mx: "auto",
          width: "100%",
          maxWidth: 900,
          px: { xs: 1.5, sm: 2, md: 0 },
          pt: { xs: 1, md: 3 },
          pb: { xs: 14, md: 4 },
          overflowX: "hidden",
        }}
      >
        <Stack spacing={{ xs: 1.5, md: 2.5 }}>
          {/* UX: Mobile-first hero dibuat compact agar konten penting langsung terlihat. */}
          <Paper
            component="section"
            elevation={0}
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: { xs: 3, md: 4 },
              border: "1px solid var(--sr-variant)",
              bgcolor: "var(--sr-container)",
              p: { xs: 1.5, md: 3 },
              minHeight: { xs: 90, md: 140 },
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
                    display: { xs: "block", md: "block" },
                    mb: 0.25,
                    fontSize: { xs: 21, md: 30 },
                    lineHeight: 1.1,
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    color: "#1c1c19",
                  }}
                >
                  Konfirmasi Pembayaran
                </Typography>

                <Typography
                  sx={{
                    maxWidth: 520,
                    fontSize: { xs: 12.5, md: 15 },
                    lineHeight: 1.45,
                    fontWeight: 700,
                    color: "var(--sr-muted)",
                  }}
                >
                  Unggah bukti transfer agar pesanan segera diproses.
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
                  name="upload_file"
                />
              </Box>
            </Stack>
          </Paper>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, 1fr) minmax(0, 1fr)",
              },
              gap: { xs: 1.5, md: 2 },
              alignItems: "stretch",
            }}
          >
            <Paper
              component="form"
              elevation={0}
              className="sr-card"
              sx={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                p: { xs: 1.5, md: 2 },
                borderRadius: { xs: 3, md: 4 },
                boxShadow: "0 18px 50px -40px rgba(0,0,0,0.42)",
                overflow: "hidden",
              }}
            >
              <Box>
                <Typography className="sr-caption" sx={{ mb: 0.5 }}>
                  Data pesanan
                </Typography>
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
                  Identitas Pembayaran
                </Typography>
              </Box>

              <Stack spacing={1.25}>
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
                    placeholder="Masukkan kode pesanan"
                    type="text"
                    value={kodePesanan}
                    sx={inputSx}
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

                  <Typography
                    className="sr-caption"
                    sx={{
                      display: "block",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Terisi otomatis bila ada pesanan terakhir.
                  </Typography>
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
                    placeholder="Contoh: 0812xxxx"
                    type="tel"
                    value={noTelepon}
                    sx={inputSx}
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
              </Stack>
            </Paper>

            <Stack spacing={1.5} sx={{ minWidth: 0 }}>
              {/* UX: Fitts's Law — area upload besar, jelas, dan mudah disentuh di mobile. */}
              <Paper
                component="label"
                elevation={0}
                sx={{
                  minWidth: 0,
                  minHeight: { xs: 150, md: 210 },
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  cursor: "pointer",
                  textAlign: "center",
                  borderRadius: { xs: 3, md: 4 },
                  border: "2px dashed var(--sr-border)",
                  bgcolor: "var(--sr-container-low)",
                  p: { xs: 2, md: 3 },
                  transition:
                    "background-color 180ms ease, border-color 180ms ease, transform 160ms ease",
                  "&:hover": {
                    bgcolor: "var(--sr-container)",
                    borderColor: "var(--sr-primary)",
                  },
                  "&:active": {
                    transform: "scale(0.99)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: { xs: 48, md: 60 },
                    height: { xs: 48, md: 60 },
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "50%",
                    bgcolor: "var(--sr-primary-soft)",
                    color: "var(--sr-primary)",
                  }}
                >
                  <Icon
                    className="text-[30px] md:text-[38px]"
                    name="upload_file"
                  />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: { xs: 14, md: 15 },
                      lineHeight: 1.25,
                      fontWeight: 900,
                      color: "#1c1c19",
                    }}
                  >
                    Upload Bukti Transfer
                  </Typography>

                  <Typography
                    className="sr-caption"
                    sx={{
                      mt: 0.5,
                      display: "block",
                      lineHeight: 1.4,
                    }}
                  >
                    JPG, PNG, atau WebP. Maks {MAX_PAYMENT_PROOF_SIZE_MB} MB.
                  </Typography>
                </Box>

                <Chip
                  label={file ? "Ganti File" : "Pilih File"}
                  sx={{
                    mt: 0.5,
                    height: 34,
                    borderRadius: 999,
                    border: "1px solid var(--sr-variant)",
                    bgcolor: "var(--sr-container-highest)",
                    color: "#1c1c19",
                    fontSize: 13,
                    fontWeight: 900,
                  }}
                />

                <Box
                  component="input"
                  accept={`.jpg,.jpeg,.png,.webp,${ALLOWED_PAYMENT_PROOF_MIME_TYPES.join(",")}`}
                  className="sr-only"
                  onChange={(event) => handleFileChange(event.target.files?.[0])}
                  type="file"
                />
              </Paper>

              <Paper
                elevation={0}
                className={file ? "sr-card" : ""}
                sx={{
                  display: file ? "flex" : "none",
                  minWidth: 0,
                  alignItems: "center",
                  gap: 1.25,
                  p: 1.25,
                  borderRadius: { xs: 3, md: 4 },
                  boxShadow: "0 18px 50px -40px rgba(0,0,0,0.42)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2.5,
                    border: "1px solid var(--sr-variant)",
                    bgcolor: "var(--sr-container)",
                    color: "var(--sr-outline)",
                  }}
                >
                  <Icon name="image" />
                </Box>

                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    sx={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: 13,
                      lineHeight: 1.2,
                      fontWeight: 900,
                      color: "#1c1c19",
                    }}
                  >
                    {file?.name}
                  </Typography>

                  <Typography className="sr-caption" sx={{ mt: 0.25 }}>
                    {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : null}
                  </Typography>
                </Box>

                {/* UX: 44x44px touch target agar mudah ditekan di mobile. */}
                <IconButton
                  aria-label="Hapus file bukti pembayaran"
                  onClick={() => setFile(null)}
                  sx={{
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: 3,
                    color: "var(--sr-muted)",
                    transition: "background-color 180ms ease, color 180ms ease",
                    "&:hover": {
                      bgcolor: "var(--sr-primary-soft)",
                      color: "var(--sr-error)",
                    },
                  }}
                  type="button"
                >
                  <Icon className="text-[20px]" name="delete" />
                </IconButton>
              </Paper>
            </Stack>
          </Box>

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            sx={{
              alignItems: { xs: "stretch", md: "center" },
              justifyContent: "space-between",
            }}
          >
            <Button
              disableElevation
              variant="contained"
              disabled={
                !kodePesanan || !noTelepon || !file || uploadMutation.isPending
              }
              onClick={() => {
                const validationError = file ? validatePaymentProofFile(file) : "Pilih file bukti pembayaran.";
                if (validationError) {
                  toast.error(validationError);
                  return;
                }
                uploadMutation.mutate();
              }}
              type="button"
              startIcon={<Icon className="text-[20px]" filled name="send" />}
              sx={{
                display: { xs: "none", md: "inline-flex" },
                minHeight: 52,
                minWidth: 240,
                px: 3,
                borderRadius: 999,
                textTransform: "none",
                fontSize: 14,
                fontWeight: 900,
                color: "white",
                bgcolor: "var(--sr-primary)",
                boxShadow: "0 14px 34px -24px rgba(0,0,0,0.5)",
                transition: "background-color 180ms ease, transform 160ms ease",
                "&:hover": {
                  bgcolor: "var(--sr-primary-container)",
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
              {uploadMutation.isPending ? "Mengirim..." : "Kirim Bukti Pembayaran"}
            </Button>
          </Stack>

          <Paper
            component="section"
            elevation={0}
            className="sr-card"
            sx={{
              p: { xs: 1.5, md: 2 },
              borderRadius: { xs: 3, md: 4 },
              boxShadow: "0 18px 50px -40px rgba(0,0,0,0.42)",
              overflow: "hidden",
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
              <Box sx={{ minWidth: 0 }}>
                <Typography className="sr-caption" sx={{ mb: 0.25 }}>
                  Riwayat sesi ini
                </Typography>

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
                  Status Unggahan
                </Typography>
              </Box>

              <Chip
                icon={<Icon className="text-[15px]" name="pending" />}
                label={uploadMutation.data?.status_pembayaran ?? "Menunggu Upload"}
                size="small"
                sx={{
                  flexShrink: 0,
                  maxWidth: { xs: 150, md: 220 },
                  height: 30,
                  borderRadius: 999,
                  border: "1px solid var(--sr-yellow-soft)",
                  bgcolor: "var(--sr-yellow-soft)",
                  color: "#5c4300",
                  "& .MuiChip-label": {
                    px: 0.75,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontSize: 11,
                    fontWeight: 900,
                  },
                  "& .MuiChip-icon": {
                    ml: 0.75,
                    color: "#5c4300",
                  },
                }}
              />
            </Stack>

            <Box
              sx={{
                display: "flex",
                minWidth: 0,
                alignItems: "center",
                gap: 1.25,
                borderRadius: 3,
                bgcolor: "var(--sr-container-low)",
                p: 1.25,
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  bgcolor: "var(--sr-yellow-soft)",
                  color: "#5c4300",
                }}
              >
                <Icon filled name="hourglass_empty" />
              </Box>

              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 14,
                    lineHeight: 1.2,
                    fontWeight: 900,
                    color: "#1c1c19",
                  }}
                >
                  {uploadMutation.data?.kode_pesanan ?? (kodePesanan || "-")}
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
                  {uploadMutation.data
                    ? "Bukti pembayaran berhasil diunggah dan menunggu verifikasi admin."
                    : "Belum ada upload pada sesi ini"}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Stack>
      </Box>

      {/* UX: Mobile thumb-zone CTA — tombol utama fixed agar tidak perlu scroll ke bawah. */}
      <Paper
        elevation={0}
        sx={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 80,
          zIndex: 40,
          display: { xs: "block", md: "none" },
          width: "100%",
          borderTop: "1px solid var(--sr-variant)",
          bgcolor: "rgba(255,255,255,0.96)",
          px: 2,
          pt: 1.5,
          pb: "calc(12px + env(safe-area-inset-bottom, 0px))",
          boxShadow: "0 -12px 30px -22px rgba(0,0,0,0.45)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <Button
          fullWidth
          disableElevation
          variant="contained"
          disabled={!kodePesanan || !noTelepon || !file || uploadMutation.isPending}
          onClick={() => {
            const validationError = file ? validatePaymentProofFile(file) : "Pilih file bukti pembayaran.";
            if (validationError) {
              toast.error(validationError);
              return;
            }
            uploadMutation.mutate();
          }}
          type="button"
          startIcon={<Icon className="text-[20px]" filled name="send" />}
          sx={{
            minHeight: 48,
            borderRadius: 999,
            textTransform: "none",
            fontSize: 14,
            fontWeight: 900,
            color: "white",
            bgcolor: "var(--sr-primary)",
            transition: "background-color 180ms ease, transform 160ms ease",
            "&:hover": {
              bgcolor: "var(--sr-primary-container)",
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
          {uploadMutation.isPending ? "Mengirim..." : "Kirim Bukti Pembayaran"}
        </Button>
      </Paper>
    </>
  );
};

export default UploadBukti;
