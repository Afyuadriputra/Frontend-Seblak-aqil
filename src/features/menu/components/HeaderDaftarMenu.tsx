
import { Box, Stack, Typography } from "@mui/material";

type HeaderDaftarMenuProps = {
  total: number;
  isLoading: boolean;
  isError: boolean;
};

export function HeaderDaftarMenu({
  total,
  isLoading,
  isError,
}: HeaderDaftarMenuProps) {
  return (
    <Stack
      direction="row"
      sx={{
        mb: 2,
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box>
        <Typography
          className="sr-display"
          variant="h6"
          sx={{ fontWeight: 900, color: "#1c1c19" }}
        >
          Menu Pilihan
        </Typography>

        {!isLoading && !isError ? (
          <Typography
            variant="body2"
            sx={{ color: "var(--sr-outline)", fontWeight: 700 }}
          >
            {total} menu ditemukan
          </Typography>
        ) : null}
      </Box>
    </Stack>
  );
}