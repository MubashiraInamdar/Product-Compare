import { jsx, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, Scripts } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { useState, useMemo } from "react";
import { Card, CardMedia, CardContent, Typography, Chip, Button, Paper, Dialog, DialogTitle, DialogContent, Table, TableHead, TableRow, TableCell, TableBody, DialogActions, CssBaseline, AppBar, Toolbar, TextField, IconButton, Grid } from "@mui/material";
import { Close, Brightness7, Brightness4 } from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, streamTimeout + 1e3);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const STATIC_PRODUCTS = [
  {
    id: "p1",
    name: "AeroPhone X12",
    brand: "AeroTech",
    price: 69990,
    image: "app/images/p1.jpg",
    features: ['6.5" OLED', "128GB", "4200mAh"],
    specs: { battery: "4200mAh", screen: '6.5" OLED', storage: "128GB", weight: "172g" }
  },
  {
    id: "p2",
    name: "AeroPhone X12 Pro",
    brand: "AeroTech",
    price: 84990,
    image: "app/images/p2.jpg",
    features: ['6.7" OLED 120Hz', "256GB", "4500mAh"],
    specs: { battery: "4500mAh", screen: '6.7" OLED 120Hz', storage: "256GB", weight: "189g" }
  },
  {
    id: "p3",
    name: "ZenBook Air 14",
    brand: "Zenix",
    price: 99990,
    image: "app/images/p3.jpg",
    features: ['14" IPS', "16GB RAM", "512GB SSD"],
    specs: { cpu: "i7 13th Gen", ram: "16GB", storage: "512GB SSD", weight: "1.19kg" }
  },
  {
    id: "p4",
    name: "ZenBook Air 16",
    brand: "Zenix",
    price: 124990,
    image: "app/images/p4.jpg",
    features: ['16" OLED', "32GB RAM", "1TB SSD"],
    specs: { cpu: "i7 14th Gen", ram: "32GB", storage: "1TB SSD", weight: "1.49kg" }
  },
  {
    id: "p5",
    name: "SoundPods S3",
    brand: "NovaAudio",
    price: 8990,
    image: "app/images/p5.jpg",
    features: ["ANC", "30h Battery", "IPX4"],
    specs: { battery: "30h total", codec: "AAC/SBC", water: "IPX4", weight: "4.8g/earbud" }
  },
  {
    id: "p6",
    name: "SoundPods S3+",
    brand: "NovaAudio",
    price: 11990,
    image: "app/images/p6.jpg",
    features: ["ANC + Transparency", "36h Battery", "IPX5"],
    specs: { battery: "36h total", codec: "AAC/aptX", water: "IPX5", weight: "5.1g/earbud" }
  },
  {
    id: "p7",
    name: "ViewMax 55 QLED",
    brand: "ViewMax",
    price: 42990,
    image: "app/images/p7.jpg",
    features: ['55" 4K QLED', "Dolby Vision", "120Hz"],
    specs: { size: '55"', panel: "QLED", refresh: "120Hz", os: "Google TV" }
  },
  {
    id: "p8",
    name: "ViewMax 65 OLED",
    brand: "ViewMax",
    price: 99990,
    image: "app/images/p8.jpg",
    features: ['65" 4K OLED', "Atmos", "144Hz"],
    specs: { size: '65"', panel: "OLED", refresh: "144Hz", os: "Google TV" }
  }
];
function ProductCard({ product, selectedIds, toggleSelected }) {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(CardMedia, { component: "img", height: "140", image: product.image, alt: product.name }),
    /* @__PURE__ */ jsxs(CardContent, { children: [
      /* @__PURE__ */ jsx(Typography, { variant: "subtitle1", fontWeight: "bold", children: product.name }),
      /* @__PURE__ */ jsx(Typography, { variant: "body2", color: "text.secondary", children: product.brand }),
      /* @__PURE__ */ jsxs(Typography, { variant: "h6", children: [
        "₹",
        product.price
      ] }),
      product.features.map((f, i) => /* @__PURE__ */ jsx(Chip, { label: f, size: "small", sx: { mr: 0.5, mt: 2 } }, i)),
      /* @__PURE__ */ jsx("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ jsx(
        Button,
        {
          variant: selectedIds.includes(product.id) ? "contained" : "outlined",
          onClick: () => toggleSelected(product.id),
          children: selectedIds.includes(product.id) ? "Added" : "Add to Compare"
        }
      ) })
    ] })
  ] });
}
function CompareBar({ selected, onClear, onCompare }) {
  if (selected.length < 2) return null;
  return /* @__PURE__ */ jsxs(
    Paper,
    {
      sx: {
        position: "fixed",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        p: 2,
        display: "flex",
        gap: 2
      },
      children: [
        /* @__PURE__ */ jsxs(Typography, { children: [
          selected.length,
          " selected"
        ] }),
        /* @__PURE__ */ jsx(Button, { variant: "outlined", onClick: onClear, children: "Clear" }),
        /* @__PURE__ */ jsx(Button, { variant: "contained", onClick: onCompare, children: "Compare" })
      ]
    }
  );
}
function CompareDialog({ open, onClose, selected, onClear }) {
  const highlightDiff = (key) => {
    const values = selected.map((p) => key === "price" ? p.price : p.specs[key] || p.features[key]);
    return new Set(values).size > 1;
  };
  return /* @__PURE__ */ jsxs(Dialog, { open, onClose, maxWidth: "lg", fullWidth: true, children: [
    /* @__PURE__ */ jsx(DialogTitle, { children: "Compare Products" }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsxs(Table, { children: [
      /* @__PURE__ */ jsx(TableHead, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableCell, { children: "Attribute" }),
        selected.map((p) => /* @__PURE__ */ jsx(TableCell, { children: p.name }, p.id))
      ] }) }),
      /* @__PURE__ */ jsxs(TableBody, { children: [
        /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { children: "Price" }),
          selected.map((p) => /* @__PURE__ */ jsxs(
            TableCell,
            {
              sx: highlightDiff("price") ? { bgcolor: "warning.light" } : {},
              children: [
                "₹",
                p.price
              ]
            },
            p.id
          ))
        ] }),
        [0, 1, 2].map((i) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxs(TableCell, { children: [
            "Feature ",
            i + 1
          ] }),
          selected.map((p) => /* @__PURE__ */ jsx(
            TableCell,
            {
              sx: highlightDiff(`feature-${i}`) ? { bgcolor: "warning.light" } : {},
              children: p.features[i] || "—"
            },
            p.id
          ))
        ] }, i)),
        Array.from(new Set(selected.flatMap((p) => Object.keys(p.specs)))).map((key) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { children: key }),
          selected.map((p) => /* @__PURE__ */ jsx(
            TableCell,
            {
              sx: highlightDiff(key) ? { bgcolor: "warning.light" } : {},
              children: p.specs[key] || "—"
            },
            p.id
          ))
        ] }, key))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsx(Button, { onClick: onClear, children: "Clear" }),
      /* @__PURE__ */ jsx(Button, { onClick: onClose, startIcon: /* @__PURE__ */ jsx(Close, {}), children: "Close" })
    ] })
  ] });
}
const root = UNSAFE_withComponentProps(function App() {
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const products = useMemo(() => {
    const q = query.toLowerCase();
    return STATIC_PRODUCTS.filter((p) => [p.name, p.brand, ...p.features].some((x) => x.toLowerCase().includes(q)));
  }, [query]);
  const selected = STATIC_PRODUCTS.filter((p) => selectedIds.includes(p.id));
  const toggleSelected = (id) => {
    setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };
  const theme = useMemo(() => createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: darkMode ? "#90caf9" : "#1976d2"
      }
    }
  }), [darkMode]);
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      })]
    }), /* @__PURE__ */ jsx("body", {
      children: /* @__PURE__ */ jsxs(ThemeProvider, {
        theme,
        children: [/* @__PURE__ */ jsx(CssBaseline, {}), /* @__PURE__ */ jsx(AppBar, {
          position: "static",
          children: /* @__PURE__ */ jsxs(Toolbar, {
            children: [/* @__PURE__ */ jsx(Typography, {
              variant: "h6",
              sx: {
                flexGrow: 1
              },
              children: "Product Compare"
            }), /* @__PURE__ */ jsx(TextField, {
              size: "small",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              placeholder: "Search...",
              variant: "outlined",
              sx: {
                background: "white",
                borderRadius: 1,
                mr: 2
              }
            }), /* @__PURE__ */ jsx(IconButton, {
              color: "inherit",
              onClick: () => setDarkMode(!darkMode),
              children: darkMode ? /* @__PURE__ */ jsx(Brightness7, {}) : /* @__PURE__ */ jsx(Brightness4, {})
            })]
          })
        }), /* @__PURE__ */ jsx(Grid, {
          container: true,
          spacing: 4,
          p: 4,
          direction: "row",
          children: products.map((p) => /* @__PURE__ */ jsx(Grid, {
            size: {
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3
            },
            children: /* @__PURE__ */ jsx(ProductCard, {
              product: p,
              selectedIds,
              toggleSelected
            })
          }, p.id))
        }), /* @__PURE__ */ jsx(CompareBar, {
          selected,
          onClear: () => setSelectedIds([]),
          onCompare: () => setShowCompare(true)
        }), /* @__PURE__ */ jsx(CompareDialog, {
          open: showCompare,
          onClose: () => setShowCompare(false),
          selected,
          onClear: () => setSelectedIds([])
        }), /* @__PURE__ */ jsx(Outlet, {}), /* @__PURE__ */ jsx(Scripts, {})]
      })
    })]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: root
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-DcDyx7ou.js", "imports": ["/assets/index-CJOPmDJK.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/root-ASoDU7mT.js", "imports": ["/assets/index-CJOPmDJK.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-8a587919.js", "version": "8a587919", "sri": void 0 };
const assetsBuildDirectory = "build\\client";
const basename = "/";
const future = { "unstable_middleware": false, "unstable_optimizeDeps": false, "unstable_splitRouteModules": false, "unstable_subResourceIntegrity": false, "unstable_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
