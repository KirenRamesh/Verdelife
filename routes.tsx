import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Product } from "./pages/Product";
import { Philosophy } from "./pages/Philosophy";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "product", Component: Product },
      { path: "philosophy", Component: Philosophy },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
