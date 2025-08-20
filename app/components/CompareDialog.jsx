import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";
import { Close } from "@mui/icons-material";

export default function CompareDialog({ open, onClose, selected, onClear }) {
  // highlights the cell
  const highlightDiff = (key) => {
    const values = selected.map((p) => (key === "price" ? p.price : p.specs[key] || p.features[key]));
    return new Set(values).size > 1;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Compare Products</DialogTitle>
      <DialogContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Attribute</TableCell>
              {selected.map((p) => <TableCell key={p.id}>{p.name}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Price</TableCell>
              {selected.map((p) => (
                <TableCell
                  key={p.id}
                  sx={highlightDiff("price") ? { bgcolor: "warning.light" } : {}}
                >
                  ₹{p.price}
                </TableCell>
              ))}
            </TableRow>
            {[0, 1, 2].map((i) => (
              <TableRow key={i}>
                <TableCell>Feature {i + 1}</TableCell>
                {selected.map((p) => (
                  <TableCell
                    key={p.id}
                    sx={highlightDiff(`feature-${i}`) ? { bgcolor: "warning.light" } : {}}
                  >
                    {p.features[i] || "—"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {Array.from(new Set(selected.flatMap((p) => Object.keys(p.specs)))).map((key) => (
              <TableRow key={key}>
                <TableCell>{key}</TableCell>
                {selected.map((p) => (
                  <TableCell
                    key={p.id}
                    sx={highlightDiff(key) ? { bgcolor: "warning.light" } : {}}
                  >
                    {p.specs[key] || "—"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClear}>Clear</Button>
        <Button onClick={onClose} startIcon={<Close />}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}