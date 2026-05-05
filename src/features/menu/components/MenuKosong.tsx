import { Box, Button, Paper, Typography } from "@mui/material";

import { Icon } from "../../../components/ui/Icon";

type MenuKosongProps = {
  onReset: () => void;
};

export function MenuKosong({ onReset }: MenuKosongProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        borderRadius: 4,
        textAlign: "center",
        border: "1px dashed var(--sr-variant)",
        bgcolor: "var(--sr-container-low)",
      }}
    >
      <Box
        sx={{
          mx: "auto",
          mb: 1.5,
          display: "grid",
          placeItems: "center",
          width: 56,
          height: 56,
          borderRadius: "50%",
          bgcolor: "white",
          color: "var(--sr-outline)",
        }}
      >
        <Icon className="text-4xl" name="search_off" />
      </Box>

      <Typography sx={{ fontWeight: 900, color: "#1c1c19" }}>
        Menu tidak ditemukan
      </Typography>

      <Typography
        variant="body2"
        sx={{
          mt: 0.5,
          color: "var(--sr-outline)",
          fontWeight: 600,
        }}
      >
        Coba gunakan kata kunci lain atau pilih kategori “Semua”.
      </Typography>

      <Button
        onClick={onReset}
        variant="contained"
        disableElevation
        sx={{
          mt: 2,
          borderRadius: 999,
          textTransform: "none",
          fontWeight: 900,
          bgcolor: "#ba1a20",
          "&:hover": {
            bgcolor: "#9f151a",
          },
        }}
      >
        Reset Filter
      </Button>
    </Paper>
  );
}