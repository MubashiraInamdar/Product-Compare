import React from "react";
import { Card, CardContent, CardMedia, Typography, Chip, Button } from "@mui/material";

export default function ProductCard({ product, selectedIds, toggleSelected }) {
  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} alt={product.name} />
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">{product.brand}</Typography>
        <Typography variant="h6">₹{product.price}</Typography>
        {product.features.map((f, i) => (
          <Chip key={i} label={f} size="small" sx={{ mr: 0.5, mt: 2 }} />
        ))}
        <div style={{ marginTop: 16 }}>
          <Button
            variant={selectedIds.includes(product.id) ? "contained" : "outlined"}
            onClick={() => toggleSelected(product.id)}
          >
            {selectedIds.includes(product.id) ? "Added" : "Add to Compare"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}