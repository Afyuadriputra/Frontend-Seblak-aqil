import { Box, Paper, Stack, Typography } from "@mui/material";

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
    <Paper
      elevation={0}
      sx={{
        px: {
          xs: 1.25,
          sm: 1.5,
          md: 1.75,
        },
        py: {
          xs: 0.85,
          md: 1,
        },
        borderRadius: 999,
        border: "1px solid rgba(93, 82, 74, 0.1)",
        bgcolor: "rgba(255, 252, 247, 0.88)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 14px 34px -30px rgba(58, 43, 35, 0.45)",
      }}
    >
      <Stack
        direction="row"
        spacing={1.25}
        sx={{
          minHeight: {
            xs: 34,
            md: 38,
          },
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            className="sr-display"
            component="h2"
            noWrap
            sx={{
              color: "#2b2521",
              fontSize: {
                xs: 16,
                sm: 17,
                md: 18,
              },
              lineHeight: 1.1,
              fontWeight: 950,
              letterSpacing: "-0.03em",
            }}
          >
            Menu Pilihan
          </Typography>
        </Box>

        {!isLoading && !isError ? (
          <Box
            sx={{
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              minHeight: {
                xs: 28,
                md: 30,
              },
              px: {
                xs: 1,
                md: 1.25,
              },
              borderRadius: 999,
              border: "1px solid rgba(93, 82, 74, 0.1)",
              bgcolor: "rgba(255, 255, 255, 0.62)",
              color: "rgba(68, 58, 51, 0.68)",
              whiteSpace: "nowrap",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 900,
                fontSize: {
                  xs: 12,
                  md: 13,
                },
                lineHeight: 1,
              }}
            >
              {total} menu
            </Typography>
          </Box>
        ) : null}
      </Stack>
    </Paper>
  );
}
