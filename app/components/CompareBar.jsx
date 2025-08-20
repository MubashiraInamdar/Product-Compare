import React from "react";
import { Paper, Typography, Button } from "@mui/material";

export default function CompareBar({ selected, onClear, onCompare }) {
  if (selected.length < 2) return null;
  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        p: 2,
        display: "flex",
        gap: 2,
      }}
    >
      <Typography>{selected.length} selected</Typography>
      <Button variant="outlined" onClick={onClear}>Clear</Button>
      <Button variant="contained" onClick={onCompare}>Compare</Button>
    </Paper>
  );
}