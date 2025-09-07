import { createBrowserRouter, createHashRouter } from "react-router-dom";
import GuestLayout from "./components/GuestLayout/GuestLayout";
import Home from "./pages/guest_pages/Home";
import Stadiamap from "./pages/guest_pages/Stadiamap";
import Terradraw from "./pages/guest_pages/Terradraw";
import Mapboxdraw from "./pages/guest_pages/Mapboxdraw";
import Dfog from "./pages/guest_pages/Dfog";
import TerradrawColoris from "./pages/guest_pages/TerradrawColoris";

const router = createHashRouter([
  {
    path: "/",
    element: <GuestLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/stadiamap",
        element: <Stadiamap />
      },
      {
        path: "/terradraw",
        element: <Terradraw />
      },
      {
        path: "/mapboxdraw",
        element: <Mapboxdraw />
      },
      {
        path: "/dfog",
        element: <Dfog />
      },
      {
        path: "/terradrawcoloris",
        element: <TerradrawColoris />
      }
    ]
  }
]);

export default router;
