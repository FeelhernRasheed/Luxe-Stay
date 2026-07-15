import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loader({ message }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        minHeight: 200,
        gap: 2,
      }}
    >
      <CircularProgress sx={{ color: "#1565C0" }} />
      {message && (
        <Typography variant="body2" sx={{ color: "#666" }}>
          {message}
        </Typography>
      )}
    </Box>
  );
}
