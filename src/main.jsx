import React, { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import Layout from "./Layout";
import Home from "./pages/Home";
import MenuPage from "./pages/Menu";
import Story from "./pages/Story";
import Marmitex from "./pages/Marmitex";
import Contact from "./pages/Contact";
import Drinks from "./pages/Drinks";
import NotFound from "./pages/NotFound";
import {
  publicPages,
  missingPage,
  normalizePagePath,
} from "../shared/pages.mjs";
import "./brand.css";

const Admin = lazy(() => import("./Admin"));
const components = {
  "/": Home,
  "/cardapio": MenuPage,
  "/nossa-historia": Story,
  "/marmitex": Marmitex,
  "/contato": Contact,
  "/bebidas": Drinks,
};
const legacyLinks = {
  "#inicio": "/",
  "#cardapio-do-dia": "/cardapio",
  "#sabores": "/cardapio",
  "#historia": "/nossa-historia",
  "#marmitex": "/marmitex",
  "#visite": "/contato",
};
const path = normalizePagePath(window.location.pathname);

function Website() {
  const [order, setOrder] = useState(null);
  const Page = components[path] || NotFound;
  const metadata = publicPages[path] || missingPage;
  useEffect(() => {
    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);
  }, [metadata]);
  const onOrder = (dish = "", type = "Marmitex") => setOrder({ dish, type });
  return (
    <Layout
      path={path}
      onOrder={onOrder}
      order={order}
      onClose={() => setOrder(null)}
    >
      <Page onOrder={onOrder} />
    </Layout>
  );
}
if (path === "/" && legacyLinks[window.location.hash])
  window.location.replace(legacyLinks[window.location.hash]);
else
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      {path === "/admin" ? (
        <Suspense fallback={<p className="admin-loading">Abrindo o painel…</p>}>
          <Admin />
        </Suspense>
      ) : (
        <Website />
      )}
    </React.StrictMode>,
  );
