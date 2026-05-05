import { Box, Chip, IconButton, Paper, Stack } from "@mui/material";

import { Icon } from "../../../components/ui/Icon";

type PencarianDanFilterMenuProps = {
  search: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  chips: string[];
};

export function PencarianDanFilterMenu({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  chips,
}: PencarianDanFilterMenuProps) {
  return (
    <Stack spacing={1.5} sx={{ mb: 3 }}>
      <Paper
        elevation={0}
        sx={{
          position: "relative",
          borderRadius: 999,
          border: "1px solid var(--sr-variant)",
          bgcolor: "white",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            left: 18,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--sr-outline)",
            display: "flex",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <Icon name="search" />
        </Box>

        <Box
          component="input"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari seblak, minuman, topping..."
          aria-label="Cari produk"
          sx={{
            width: "100%",
            border: 0,
            outline: 0,
            py: 1.6,
            pl: 6,
            pr: search ? 6 : 2,
            fontSize: 15,
            fontWeight: 700,
            color: "#1c1c19",
            bgcolor: "transparent",
            "&::placeholder": {
              color: "var(--sr-outline)",
              fontWeight: 600,
            },
          }}
        />

        {search ? (
          <IconButton
            aria-label="Hapus pencarian"
            onClick={() => onSearchChange("")}
            size="small"
            sx={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "var(--sr-container)",
              "&:hover": {
                bgcolor: "var(--sr-variant)",
              },
            }}
          >
            <Icon className="text-[18px]" name="close" />
          </IconButton>
        ) : null}
      </Paper>

      <Box
        className="sr-no-scrollbar"
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 0.5,
        }}
      >
        {chips.map((chip) => {
          const selected = activeCategory === chip;

          return (
            <Chip
              key={chip}
              label={chip}
              clickable
              onClick={() => onCategoryChange(chip)}
              variant={selected ? "filled" : "outlined"}
              sx={{
                flexShrink: 0,
                height: 38,
                borderRadius: 999,
                px: 0.5,
                fontWeight: 900,
                borderColor: selected
                  ? "var(--sr-primary)"
                  : "var(--sr-variant)",
                bgcolor: selected ? "var(--sr-primary-container)" : "white",
                color: selected ? "var(--sr-primary-soft)" : "#1c1c19",
                "&:hover": {
                  bgcolor: selected
                    ? "var(--sr-primary-container)"
                    : "var(--sr-container)",
                },
              }}
            />
          );
        })}
      </Box>
    </Stack>
  );
}