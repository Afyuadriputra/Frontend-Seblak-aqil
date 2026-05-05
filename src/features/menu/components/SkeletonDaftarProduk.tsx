import { Box, Card, Skeleton } from "@mui/material";

export function SkeletonDaftarProduk() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 2, md: 3 },
      }}
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <Card
          key={index}
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            border: "1px solid var(--sr-variant)",
          }}
        >
          <Skeleton variant="rectangular" height={180} />

          <Box sx={{ p: 2 }}>
            <Skeleton width="80%" height={26} />
            <Skeleton width="50%" height={20} />
            <Skeleton width="70%" height={34} sx={{ mt: 2 }} />
            <Skeleton variant="rounded" width="100%" height={44} sx={{ mt: 1 }} />
          </Box>
        </Card>
      ))}
    </Box>
  );
}