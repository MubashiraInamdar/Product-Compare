import React, { useMemo, useState } from "react";
import { Outlet, Scripts } from "react-router";
import { AppBar, Toolbar, Typography, TextField, IconButton, Grid, CssBaseline } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { STATIC_PRODUCTS } from "./data/products";
import ProductCard from "./components/ProductCard";
import CompareBar from "./components/CompareBar";
import CompareDialog from "./components/CompareDialog";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const products = useMemo(() => {
    const q = query.toLowerCase();
    return STATIC_PRODUCTS.filter(
      (p) => [p.name, p.brand, ...p.features].some((x) => x.toLowerCase().includes(q))
    );
  }, [query]);

  const selected = STATIC_PRODUCTS.filter((p) => selectedIds.includes(p.id));

  //Toggles the button when product is added/removed to/from compare
  const toggleSelected = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  //Theme selection
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: darkMode ? "#90caf9" : "#1976d2" },
        },
      }),
    [darkMode]
  );
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </head>
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AppBar position="static">
            <Toolbar>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>Product Compare</Typography>
              {/* Search Bar */}
              <TextField
                size="small"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                variant="outlined"
                sx={{ background: "white", borderRadius: 1, mr: 2 }}
              />
              {/* Theme toggle button */}
              <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Toolbar>
          </AppBar>

          {/* Products grid */}
          <Grid container spacing={4} p={4} direction="row">
            {products.map((p) => (
              <Grid size={{xs:12, sm:6,md:4, lg:3}} key={p.id}>
                <ProductCard product={p} selectedIds={selectedIds} toggleSelected={toggleSelected} />
              </Grid>
            ))}
          </Grid>

          {/* Display compareBar if product is added to compare */}
          <CompareBar selected={selected} onClear={() => setSelectedIds([])} onCompare={() => setShowCompare(true)} />

          {/* Displays detailed compare view of products */}
          <CompareDialog open={showCompare} onClose={() => setShowCompare(false)} selected={selected} onClear={() => setSelectedIds([])} />
          <Outlet />
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  );
}
