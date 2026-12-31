import { useContext } from "react";
import { Box, IconButton, useTheme, Typography } from "@mui/material";
import { ColorModeContext } from "../theme";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

const Topbar = () => {
  const theme = useTheme();

  const colorMode = useContext(ColorModeContext);

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      p={2}
      backgroundColor="#0F1C1A;"
    >
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        borderRadius="3px"
        marginLeft="20px"
      >
        <Typography variant="h5" style={{ color: "#fff5ee" }}>
          Welcome to Arkeo Dashboard
        </Typography>
      </Box>
    </Box>
  );
};

export default Topbar;
