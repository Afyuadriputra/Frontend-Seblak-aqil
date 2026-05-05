import { createBrowserRouter } from "react-router-dom";

import { AppShell } from "../components/layout/AppShell";
import { routes } from "../constants/routes";
import Checkout from "../pages/Checkout";
import DetailProduk from "../pages/DetailProduk";
import Home from "../pages/Home";
import LacakPesanan from "../pages/LacakPesanan";
import Success from "../pages/Success";
import UploadBukti from "../pages/UploadBukti";

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { element: <Home />, path: routes.home },
      { element: <DetailProduk />, path: routes.productDetail },
      { element: <Checkout />, path: routes.checkout },
      { element: <Success />, path: routes.success },
      { element: <UploadBukti />, path: routes.uploadBukti },
      { element: <LacakPesanan />, path: routes.lacakPesanan },
    ],
  },
]);
