import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import { Icon } from "../../../components/ui/Icon";
import { productDetailPath } from "../../../constants/routes";
import { cn, formatRupiah, resolveAssetUrl } from "../../../lib/utils";
import type { Product } from "../../../types/product";
import { isProdukTersedia } from "../utils/produk";

type KartuProdukProps = {
  product: Product;
  cartQuantity?: number;
  onAdd: (product: Product) => void;
  onSetQuantity: (productId: Product["id"], quantity: number) => void;
};

export function KartuProduk({
  product,
  cartQuantity,
  onAdd,
  onSetQuantity,
}: KartuProdukProps) {
  const available = isProdukTersedia(product);
  const badge = available ? "Tersedia" : "Habis";
  const imageUrl = resolveAssetUrl(product.gambar);
  const isInCart = typeof cartQuantity === "number" && cartQuantity > 0;

  return (
    <Card
      elevation={0}
      className={cn(!available && "opacity-70 grayscale-[0.45]")}
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        borderRadius: { xs: 3, sm: 3.5, md: 4 },
        border: "1px solid var(--sr-variant)",
        bgcolor: "white",
        boxShadow: "0 10px 30px -24px rgba(0,0,0,0.45)",
        transition:
          "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
        willChange: available ? "transform" : "auto",

        // UX: Micro-interactions kept subtle; hover improves affordance on desktop only.
        "@media (hover: hover)": {
          "&:hover": {
            transform: available ? "translateY(-4px)" : "none",
            boxShadow: available
              ? "0 20px 48px -30px rgba(0,0,0,0.5)"
              : "0 10px 30px -24px rgba(0,0,0,0.45)",
            borderColor: available
              ? alpha("#ba1a20", 0.35)
              : "var(--sr-variant)",
          },
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={productDetailPath(product.id)}
        aria-label={`Lihat detail ${product.nama_produk}`}
        sx={{
          position: "relative",
          display: "block",
          minHeight: { xs: 156, sm: 172, md: 196 },
          bgcolor: "var(--sr-container-high)",

          // UX: Accessibility focus state for keyboard users.
          "&.Mui-focusVisible": {
            outline: "3px solid",
            outlineColor: alpha("#ba1a20", 0.35),
            outlineOffset: -3,
          },
        }}
      >
        {imageUrl ? (
          <CardMedia
            component="img"
            image={imageUrl}
            alt={product.nama_produk}
            loading="lazy"
            sx={{
              width: "100%",
              height: { xs: 156, sm: 172, md: 196 },
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <Box
            sx={{
              height: { xs: 156, sm: 172, md: 196 },
              display: "grid",
              placeItems: "center",
              color: "var(--sr-outline)",
            }}
          >
            <Icon className="text-5xl" name="restaurant" />
          </Box>
        )}

        <Chip
          label={badge}
          size="small"
          sx={{
            position: "absolute",
            top: { xs: 1, md: 1.25 },
            left: { xs: 1, md: 1.25 },
            height: 28,
            px: 0.5,
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: "0.01em",
            color: available ? "white" : "var(--sr-muted)",
            bgcolor: available ? "var(--sr-green)" : "var(--sr-variant)",
            boxShadow: available
              ? "0 8px 18px -12px rgba(0,0,0,0.55)"
              : "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.24))",
            opacity: 0,
            transition: "opacity 180ms ease",

            "@media (hover: hover)": {
              ".MuiCardActionArea-root:hover &": {
                opacity: 1,
              },
            },
          }}
        />
      </CardActionArea>

      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          p: { xs: 2, sm: 2, md: 2.25 },
          "&:last-child": {
            pb: { xs: 2, sm: 2, md: 2.25 },
          },
        }}
      >
        <Stack
          spacing={{ xs: 1, md: 1.25 }}
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          {/* UX: Gestalt proximity groups product identity together. */}
          <Stack spacing={0.75} sx={{ minHeight: { xs: 72, md: 78 } }}>
            <Typography
              className="sr-display line-clamp-2"
              variant="h6"
              component="h3"
              sx={{
                fontSize: { xs: 16, sm: 17, md: 18 },
                lineHeight: 1.25,
                fontWeight: 900,
                color: "#1c1c19",
                letterSpacing: "-0.02em",
                overflowWrap: "anywhere",
              }}
            >
              {product.nama_produk}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: "inline-flex",
                width: "fit-content",
                maxWidth: "100%",
                color: "var(--sr-outline)",
                fontSize: { xs: 12, md: 12.5 },
                lineHeight: 1.35,
                fontWeight: 800,
              }}
            >
              {product.nama_kategori || "Menu"}
            </Typography>
          </Stack>

          {/* UX: Visual hierarchy keeps price as the key decision point before CTA. */}
          <Typography
            className="sr-display"
            sx={{
              mt: "auto",
              pt: { xs: 0.5, md: 1 },
              fontSize: { xs: 21, sm: 22, md: 24 },
              lineHeight: 1.15,
              fontWeight: 900,
              color: available ? "var(--sr-primary)" : "var(--sr-outline)",
              letterSpacing: "-0.025em",
            }}
          >
            {formatRupiah(product.harga)}
          </Typography>

          {isInCart ? (
            <Paper
              elevation={0}
              sx={{
                mt: { xs: 0.5, md: 0.75 },
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                minHeight: 52,
                borderRadius: 3,
                border: "1px solid var(--sr-variant)",
                bgcolor: "var(--sr-container)",
                p: 0.5,
              }}
            >
              <IconButton
                aria-label={`Kurangi ${product.nama_produk}`}
                onClick={() => onSetQuantity(product.id, cartQuantity - 1)}
                size="small"
                sx={{
                  // UX: Fitts's Law applied to mobile touch target size.
                  width: 44,
                  height: 44,
                  flex: "0 0 44px",
                  borderRadius: 2.5,
                  color: "#1c1c19",
                  transition:
                    "background-color 160ms ease, transform 160ms ease",
                  "&:hover": {
                    bgcolor: "var(--sr-variant)",
                  },
                  "&:active": {
                    transform: "scale(0.96)",
                  },
                  "&.Mui-focusVisible": {
                    outline: "3px solid",
                    outlineColor: alpha("#ba1a20", 0.3),
                    outlineOffset: 2,
                  },
                }}
              >
                <Icon className="text-[18px]" name="remove" />
              </IconButton>

              <Stack
                spacing={0.25}
                sx={{
                  minWidth: 48,
                  px: 1,
                  textAlign: "center",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 15,
                    lineHeight: 1,
                    fontWeight: 900,
                    color: "#1c1c19",
                  }}
                >
                  {cartQuantity}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: "var(--sr-outline)",
                    fontSize: 11,
                    lineHeight: 1.2,
                    fontWeight: 700,
                  }}
                >
                  item
                </Typography>
              </Stack>

              <IconButton
                aria-label={`Tambah ${product.nama_produk}`}
                onClick={() => onAdd(product)}
                size="small"
                disabled={!available}
                sx={{
                  // UX: Fitts's Law applied to mobile touch target size.
                  width: 44,
                  height: 44,
                  flex: "0 0 44px",
                  borderRadius: 2.5,
                  color: "white",
                  bgcolor: "var(--sr-green)",
                  transition:
                    "background-color 160ms ease, transform 160ms ease",
                  "&:hover": {
                    bgcolor: "#178a4b",
                  },
                  "&:active": {
                    transform: "scale(0.96)",
                  },
                  "&.Mui-focusVisible": {
                    outline: "3px solid",
                    outlineColor: alpha("#178a4b", 0.35),
                    outlineOffset: 2,
                  },
                  "&.Mui-disabled": {
                    bgcolor: "var(--sr-variant)",
                    color: "var(--sr-muted)",
                  },
                }}
              >
                <Icon className="text-[18px]" filled name="add" />
              </IconButton>
            </Paper>
          ) : (
            <Button
              fullWidth
              disableElevation
              variant="contained"
              disabled={!available}
              onClick={() => onAdd(product)}
              startIcon={
                available ? <Icon filled name="add_shopping_cart" /> : null
              }
              sx={{
                // UX: Primary CTA placed at bottom and sized for thumb reach.
                mt: { xs: 0.5, md: 0.75 },
                minHeight: 48,
                borderRadius: 3,
                textTransform: "none",
                fontSize: { xs: 15, md: 16 },
                lineHeight: 1.25,
                fontWeight: 900,
                bgcolor: "#ba1a20",
                boxShadow: "0 12px 24px -18px rgba(186,26,32,0.75)",
                transition:
                  "background-color 160ms ease, transform 160ms ease, box-shadow 160ms ease",
                "&:hover": {
                  bgcolor: "#9f151a",
                  boxShadow: "0 14px 28px -18px rgba(186,26,32,0.85)",
                },
                "&:active": {
                  transform: "scale(0.985)",
                },
                "&.Mui-focusVisible": {
                  outline: "3px solid",
                  outlineColor: alpha("#ba1a20", 0.35),
                  outlineOffset: 2,
                },
                "&.Mui-disabled": {
                  bgcolor: "var(--sr-variant)",
                  color: "var(--sr-muted)",
                  boxShadow: "none",
                },
              }}
            >
              {available ? "Tambah" : "Habis"}
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}