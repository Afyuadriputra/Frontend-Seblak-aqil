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
    <Box
      component="section"
      aria-label="Pencarian dan filter menu"
      sx={{
        position: "sticky",
        top: {
          xs: "calc(72px + env(safe-area-inset-top, 0px))",
          md: 80,
        },
        zIndex: 50,
        mb: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: {
            xs: 1,
            sm: 1.25,
          },
          borderRadius: {
            xs: 3.5,
            md: 4,
          },
          border: "1px solid rgba(93, 82, 74, 0.12)",
          bgcolor: "rgba(255, 252, 247, 0.92)",
          backdropFilter: "blur(18px)",
          boxShadow: "0 18px 44px -34px rgba(58, 43, 35, 0.5)",
        }}
      >
        <Stack spacing={1.25}>
          <Paper
            elevation={0}
            sx={{
              position: "relative",
              borderRadius: 999,
              border: "1px solid rgba(93, 82, 74, 0.12)",
              bgcolor: "rgba(255, 255, 255, 0.88)",
              overflow: "hidden",
              "&:focus-within": {
                borderColor: "rgba(95, 74, 63, 0.42)",
                boxShadow: "0 0 0 3px rgba(95, 74, 63, 0.12)",
              },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                left: 18,
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(68, 58, 51, 0.5)",
                display: "flex",
                alignItems: "center",
                pointerEvents: "none",
              }}
            >
              <Icon name="search" />
            </Box>

            <Box
              component="input"
              name="cari-menu"
              autoComplete="off"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Cari seblak, minuman, topping…"
              aria-label="Cari produk"
              sx={{
                width: "100%",
                minHeight: {
                  xs: 48,
                  md: 52,
                },
                border: 0,
                outline: 0,
                py: 1.5,
                pl: 6,
                pr: search ? 6 : 2,
                fontSize: {
                  xs: 14,
                  md: 15,
                },
                fontWeight: 750,
                color: "#2b2521",
                bgcolor: "transparent",
                WebkitTapHighlightColor: "transparent",
                "&::placeholder": {
                  color: "rgba(68, 58, 51, 0.45)",
                  fontWeight: 650,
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
                  width: 36,
                  height: 36,
                  bgcolor: "rgba(93, 82, 74, 0.08)",
                  color: "rgba(68, 58, 51, 0.72)",
                  "&:hover": {
                    bgcolor: "rgba(93, 82, 74, 0.14)",
                  },
                  "&:focus-visible": {
                    outline: "2px solid rgba(95, 74, 63, 0.52)",
                    outlineOffset: 2,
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
              pb: 0.25,
              scrollSnapType: "x proximity",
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
                    scrollSnapAlign: "start",
                    minHeight: 38,
                    borderRadius: 999,
                    px: 0.75,
                    fontWeight: 900,
                    borderColor: selected
                      ? "rgba(95, 74, 63, 0.34)"
                      : "rgba(93, 82, 74, 0.14)",
                    bgcolor: selected
                      ? "rgba(95, 74, 63, 0.12)"
                      : "rgba(255, 255, 255, 0.72)",
                    color: selected ? "#4d3d35" : "rgba(68, 58, 51, 0.7)",
                    "&:hover": {
                      bgcolor: selected
                        ? "rgba(95, 74, 63, 0.16)"
                        : "rgba(255, 255, 255, 0.95)",
                    },
                    "& .MuiChip-label": {
                      px: 1,
                    },
                  }}
                />
              );
            })}
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
