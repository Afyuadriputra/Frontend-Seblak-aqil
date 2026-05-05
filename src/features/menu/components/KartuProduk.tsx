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
        overflow: "hidden",
        borderRadius: 4,
        border: "1px solid var(--sr-variant)",
        bgcolor: "white",
        transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
        "&:hover": {
          transform: available ? "translateY(-4px)" : "none",
          boxShadow: available ? "0 18px 45px -30px rgba(0,0,0,0.45)" : "none",
          borderColor: available ? alpha("#ba1a20", 0.35) : "var(--sr-variant)",
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={productDetailPath(product.id)}
        sx={{
          position: "relative",
          display: "block",
          bgcolor: "var(--sr-container-high)",
        }}
      >
        {imageUrl ? (
          <CardMedia
            component="img"
            image={imageUrl}
            alt={product.nama_produk}
            sx={{
              height: { xs: 150, md: 190 },
              objectFit: "cover",
            }}
          />
        ) : (
          <Box
            sx={{
              height: { xs: 150, md: 190 },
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
            top: 10,
            left: 10,
            height: 26,
            borderRadius: 999,
            fontWeight: 900,
            color: available ? "white" : "var(--sr-muted)",
            bgcolor: available ? "var(--sr-green)" : "var(--sr-variant)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.22))",
            opacity: 0,
            transition: "opacity 180ms ease",
            ".MuiCardActionArea-root:hover &": {
              opacity: 1,
            },
          }}
        />
      </CardActionArea>

      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          p: { xs: 1.5, md: 2 },
          "&:last-child": {
            pb: { xs: 1.5, md: 2 },
          },
        }}
      >
        <Box sx={{ minHeight: 74 }}>
          <Typography
            className="sr-display line-clamp-2"
            sx={{
              fontSize: { xs: 16, md: 18 },
              lineHeight: 1.25,
              fontWeight: 900,
              color: "#1c1c19",
              letterSpacing: "-0.02em",
            }}
          >
            {product.nama_produk}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              mt: 0.75,
              display: "inline-flex",
              color: "var(--sr-outline)",
              fontWeight: 800,
            }}
          >
            {product.nama_kategori || "Menu"}
          </Typography>
        </Box>

        <Typography
          className="sr-display"
          sx={{
            mt: "auto",
            pt: 1.5,
            fontSize: { xs: 20, md: 24 },
            lineHeight: 1.2,
            fontWeight: 900,
            color: available ? "var(--sr-primary)" : "var(--sr-outline)",
          }}
        >
          {formatRupiah(product.harga)}
        </Typography>

        {isInCart ? (
          <Paper
            elevation={0}
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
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
                width: 36,
                height: 36,
                borderRadius: 2.5,
                color: "#1c1c19",
                "&:hover": {
                  bgcolor: "var(--sr-variant)",
                },
              }}
            >
              <Icon className="text-[18px]" name="remove" />
            </IconButton>

            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  fontSize: 14,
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
                  fontWeight: 700,
                }}
              >
                item
              </Typography>
            </Box>

            <IconButton
              aria-label={`Tambah ${product.nama_produk}`}
              onClick={() => onAdd(product)}
              size="small"
              disabled={!available}
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2.5,
                color: "white",
                bgcolor: "var(--sr-green)",
                "&:hover": {
                  bgcolor: "#178a4b",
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
            startIcon={available ? <Icon filled name="add_shopping_cart" /> : null}
            sx={{
              mt: 1.5,
              minHeight: 44,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 900,
              bgcolor: "#ba1a20",
              "&:hover": {
                bgcolor: "#9f151a",
              },
              "&.Mui-disabled": {
                bgcolor: "var(--sr-variant)",
                color: "var(--sr-muted)",
              },
            }}
          >
            {available ? "Tambah" : "Habis"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}