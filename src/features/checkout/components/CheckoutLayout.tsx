import type { ReactNode } from "react";
import { Box, Stack } from "@mui/material";

type CheckoutLayoutProps = {
  left: ReactNode;
  right: ReactNode;
};

export function CheckoutLayout({ left, right }: CheckoutLayoutProps) {
  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: 1280,
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(4, minmax(0, 1fr))",
          md: "repeat(8, minmax(0, 1fr))",
        },
        gap: { xs: 1.5, md: 3, lg: 4 },
        pb: { xs: 16, md: 3 },
      }}
    >
      <Stack
        spacing={{ xs: 1.5, md: 2.5 }}
        sx={{
          gridColumn: { xs: "span 4", md: "span 5" },
          minWidth: 0,
        }}
      >
        {left}
      </Stack>

      <Stack
        spacing={{ xs: 1.5, md: 2.5 }}
        sx={{
          gridColumn: { xs: "span 4", md: "span 3" },
          minWidth: 0,
        }}
      >
        {right}
      </Stack>
    </Box>
  );
}