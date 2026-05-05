import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Container,
  Divider,
  Paper,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";

import { routes } from "../constants/routes";
import { useCartStore } from "../features/cart/store";
import { getCategories, getProducts } from "../features/menu/api";
import { BannerMenu } from "../features/menu/components/BannerMenu";
import { HeaderDaftarMenu } from "../features/menu/components/HeaderDaftarMenu";
import { KartuProduk } from "../features/menu/components/KartuProduk";
import { MenuKosong } from "../features/menu/components/MenuKosong";
import { PencarianDanFilterMenu } from "../features/menu/components/PencarianDanFilterMenu";
import { SkeletonDaftarProduk } from "../features/menu/components/SkeletonDaftarProduk";
import { TombolKeranjangMengambang } from "../features/menu/components/TombolKeranjangMengambang";
import { isProdukTersedia } from "../features/menu/utils/produk";
import type { Product } from "../types/product";

const Home = () => {
  const navigate = useNavigate();

  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.totalItems());
  const totalPrice = useCartStore((state) => state.totalPrice());

  const {
    data: products = [],
    isError,
    isLoading,
  } = useQuery({
    queryFn: getProducts,
    queryKey: ["products"],
  });

  const { data: categories = [] } = useQuery({
    queryFn: getCategories,
    queryKey: ["categories"],
  });

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const chips = useMemo(
    () => ["Semua", ...categories.map((category) => category.nama_kategori)],
    [categories],
  );

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchSearch =
        !keyword ||
        product.nama_produk.toLowerCase().includes(keyword) ||
        product.nama_kategori?.toLowerCase().includes(keyword);

      const matchCategory =
        activeCategory === "Semua" || product.nama_kategori === activeCategory;

      return matchSearch && matchCategory;
    });
  }, [products, search, activeCategory]);

  const handleAddItem = (product: Product) => {
    if (!isProdukTersedia(product)) return;

    addItem(product);
    setSnackbarOpen(true);
  };

  const handleResetFilter = () => {
    setSearch("");
    setActiveCategory("Semua");
  };

  const handleCheckout = () => {
    navigate(routes.checkout);
  };

  return (
    <>
      <Box
        component="main"
        sx={{
          position: "relative",
          minHeight: "100dvh",
          overflow: "hidden",
          bgcolor: "#f8f4ef",
          pb: {
            xs: totalItems > 0 ? 16 : 5,
            md: totalItems > 0 ? 13 : 7,
          },
          "&::before": {
            content: '""',
            position: "absolute",
            top: -180,
            right: {
              xs: -180,
              md: -80,
            },
            width: {
              xs: 360,
              md: 520,
            },
            height: {
              xs: 360,
              md: 520,
            },
            borderRadius: "50%",
            bgcolor: "rgba(128, 92, 75, 0.08)",
            pointerEvents: "none",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            left: {
              xs: -180,
              md: -120,
            },
            bottom: 120,
            width: {
              xs: 320,
              md: 440,
            },
            height: {
              xs: 320,
              md: 440,
            },
            borderRadius: "50%",
            bgcolor: "rgba(183, 162, 140, 0.12)",
            pointerEvents: "none",
          },
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 1,
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
            pt: {
              xs: 2,
              sm: 2.5,
              md: 4,
            },
          }}
        >
          <Stack
            spacing={{
              xs: 2.5,
              md: 4,
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "minmax(0, 1.18fr) minmax(320px, 0.82fr)",
                },
                gap: {
                  xs: 2,
                  md: 3,
                  lg: 4,
                },
                alignItems: "stretch",
              }}
            >
              <Box
                sx={{
                  minWidth: 0,
                  "& > *": {
                    height: "100%",
                  },
                }}
              >
                <BannerMenu
                  totalItems={totalItems}
                  onCartClick={handleCheckout}
                />
              </Box>

              <Paper
                elevation={0}
                sx={{
                  display: {
                    xs: "none",
                    lg: "flex",
                  },
                  flexDirection: "column",
                  justifyContent: "space-between",
                  borderRadius: 5,
                  p: 3,
                  minHeight: 220,
                  border: "1px solid rgba(95, 80, 70, 0.12)",
                  bgcolor: "rgba(255, 252, 247, 0.74)",
                  backdropFilter: "blur(18px)",
                  boxShadow: "0 24px 70px -52px rgba(60, 43, 35, 0.42)",
                }}
              >
                <Box>
                  <Typography
                    variant="overline"
                    sx={{
                      display: "block",
                      mb: 1,
                      letterSpacing: "0.14em",
                      fontWeight: 900,
                      color: "rgba(75, 61, 54, 0.58)",
                    }}
                  >
                    Ringkasan Menu
                  </Typography>

                  <Typography
                    className="sr-display"
                    sx={{
                      fontSize: 34,
                      lineHeight: 1.05,
                      letterSpacing: "-0.045em",
                      fontWeight: 950,
                      color: "#2b2521",
                    }}
                  >
                    Cepat dipilih, mudah dipesan.
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  divider={
                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{ borderColor: "rgba(95, 80, 70, 0.12)" }}
                    />
                  }
                  spacing={2.5}
                  sx={{
                    pt: 3,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        fontSize: 28,
                        lineHeight: 1,
                        fontWeight: 950,
                        color: "#3a302a",
                      }}
                    >
                      {products.length}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.75,
                        fontSize: 13,
                        fontWeight: 800,
                        color: "rgba(75, 61, 54, 0.58)",
                      }}
                    >
                      Total menu
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        fontSize: 28,
                        lineHeight: 1,
                        fontWeight: 950,
                        color: "#3a302a",
                      }}
                    >
                      {filteredProducts.length}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.75,
                        fontSize: 13,
                        fontWeight: 800,
                        color: "rgba(75, 61, 54, 0.58)",
                      }}
                    >
                      Ditampilkan
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Box>

            <Paper
              elevation={0}
              sx={{
                position: {
                  xs: "sticky",
                  md: "static",
                },
                top: {
                  xs: 8,
                  md: "auto",
                },
                zIndex: {
                  xs: 30,
                  md: "auto",
                },
                p: {
                  xs: 1,
                  sm: 1.25,
                  md: 1.5,
                },
                borderRadius: {
                  xs: 4,
                  md: 5,
                },
                border: "1px solid rgba(95, 80, 70, 0.12)",
                bgcolor: {
                  xs: "rgba(255, 252, 247, 0.9)",
                  md: "rgba(255, 252, 247, 0.72)",
                },
                backdropFilter: "blur(18px)",
                boxShadow: {
                  xs: "0 16px 44px -34px rgba(60, 43, 35, 0.5)",
                  md: "0 20px 70px -58px rgba(60, 43, 35, 0.45)",
                },
              }}
            >
              <PencarianDanFilterMenu
                search={search}
                onSearchChange={setSearch}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                chips={chips}
              />
            </Paper>

            <Paper
              elevation={0}
              sx={{
                borderRadius: {
                  xs: 4,
                  md: 5,
                },
                p: {
                  xs: 1.5,
                  sm: 2,
                  md: 3,
                },
                border: "1px solid rgba(95, 80, 70, 0.1)",
                bgcolor: "rgba(255, 252, 247, 0.68)",
                boxShadow: "0 22px 80px -64px rgba(60, 43, 35, 0.55)",
              }}
            >
              <Stack
                spacing={{
                  xs: 2,
                  md: 2.5,
                }}
              >
                <HeaderDaftarMenu
                  total={filteredProducts.length}
                  isLoading={isLoading}
                  isError={isError}
                />

                {isLoading ? <SkeletonDaftarProduk /> : null}

                {isError ? (
                  <Alert
                    severity="error"
                    sx={{
                      borderRadius: 3,
                      fontWeight: 800,
                      alignItems: "center",
                      border: "1px solid rgba(149, 48, 48, 0.16)",
                      bgcolor: "rgba(255, 245, 245, 0.88)",
                      color: "#6f2c2c",
                      "& .MuiAlert-icon": {
                        color: "#9a4a4a",
                      },
                    }}
                  >
                    Gagal memuat produk dari backend API.
                  </Alert>
                ) : null}

                {!isLoading && !isError && !products.length ? (
                  <Alert
                    severity="info"
                    sx={{
                      borderRadius: 3,
                      fontWeight: 800,
                      alignItems: "center",
                      border: "1px solid rgba(92, 80, 68, 0.14)",
                      bgcolor: "rgba(255, 252, 247, 0.9)",
                      color: "#4e443d",
                      "& .MuiAlert-icon": {
                        color: "#7a6a5f",
                      },
                    }}
                  >
                    Produk belum tersedia di backend.
                  </Alert>
                ) : null}

                {!isLoading &&
                !isError &&
                products.length > 0 &&
                !filteredProducts.length ? (
                  <MenuKosong onReset={handleResetFilter} />
                ) : null}

                {!isLoading && !isError && filteredProducts.length > 0 ? (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(2, minmax(0, 1fr))",
                        md: "repeat(3, minmax(0, 1fr))",
                        lg: "repeat(4, minmax(0, 1fr))",
                        xl: "repeat(4, minmax(0, 1fr))",
                      },
                      gap: {
                        xs: 1.5,
                        sm: 2,
                        md: 2.5,
                        lg: 3,
                      },
                      alignItems: "stretch",
                    }}
                  >
                    {filteredProducts.map((product) => {
                      const cartItem = items.find(
                        (item) => item.product.id === product.id,
                      );

                      return (
                        <Box
                          key={product.id}
                          sx={{
                            minWidth: 0,
                            display: "flex",
                            "& > *": {
                              width: "100%",
                            },
                          }}
                        >
                          <KartuProduk
                            product={product}
                            cartQuantity={cartItem?.quantity}
                            onAdd={handleAddItem}
                            onSetQuantity={setQuantity}
                          />
                        </Box>
                      );
                    })}
                  </Box>
                ) : null}
              </Stack>
            </Paper>
          </Stack>
        </Container>
      </Box>

      <TombolKeranjangMengambang
        totalItems={totalItems}
        totalPrice={totalPrice}
        onCheckout={handleCheckout}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={1400}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        sx={{
          bottom: {
            xs: totalItems > 0 ? 150 : 24,
            md: totalItems > 0 ? 112 : 24,
          },
          "& .MuiSnackbarContent-root": {
            borderRadius: 3,
          },
        }}
      >
        <Alert
          severity="success"
          variant="filled"
          sx={{
            minWidth: {
              xs: "calc(100vw - 32px)",
              sm: 360,
            },
            borderRadius: 3,
            fontWeight: 900,
            bgcolor: "#4f6f52",
            color: "#fffaf5",
            boxShadow: "0 18px 48px -26px rgba(45, 54, 42, 0.55)",
            "& .MuiAlert-icon": {
              color: "#fffaf5",
            },
          }}
        >
          Produk ditambahkan ke keranjang.
        </Alert>
      </Snackbar>
    </>
  );
};

export default Home;