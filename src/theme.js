import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#fff5ee",
          200: "#e8ded5",
          300: "#cfc3b8",
          400: "#8B867E",
          500: "#5A7D7C",
          600: "#456766",
          700: "#31514f",
          800: "#1d3935",
          900: "#0F1C1A",
        },
        primary: {
          100: "#fff5ee",
          200: "#043729", // MAIN BACKGROUND
          300: "rgba(255, 245, 238, 0.10)", // TABLE COLUMNS
          400: "rgba(255, 245, 238, 0.05)",
          500: "#fff5ee", // PRIMARY TEXT
          600: "#0F2822", // SURFACE / BUTTON BACKGROUND
          700: "rgba(255, 245, 238, 0.20)", // TABLE HEADER
          800: "#8B867E", // MUTED TEXT
          900: "#021f18",
        },
        greenAccent: {
          100: "#fff0cf",
          200: "#ead6a5",
          300: "#dfc27e",
          400: "#d4b66e",
          500: "#C9A962", // GOLD ACCENT
          600: "#a88a4e",
          700: "#80683b",
          800: "#574727",
          900: "#302714",
        },
        redAccent: {
          100: "#f8dcdb",
          200: "#f1b9b7",
          300: "#e99592",
          400: "#e2726e",
          500: "#db4f4a",
          600: "#af3f3b",
          700: "#832f2c",
          800: "#58201e",
          900: "#2c100f",
        },
        blueAccent: {
          100: "#fff5ee",
          200: "#e8ded5",
          300: "#cfc3b8",
          400: "#8B867E",
          500: "#5A7D7C",
          600: "#456766",
          700: "#31514f",
          800: "#1d3935",
          900: "#0F1C1A",
        },
        text: {
          100: "#fff5ee",
          200: "#8B867E",
          300: "#5A7D7C",
          400: "#456766",
          500: "#31514f",
          600: "#1d3935",
          700: "#0F1C1A",
          800: "#0a2922",
          900: "#043729",
        },
      }
    : {
        grey: {
          100: "#043729",
          200: "#0a2922",
          300: "#1d3935",
          400: "#31514f",
          500: "#456766",
          600: "#5A7D7C",
          700: "#8B867E",
          800: "#cfc3b8",
          900: "#fff5ee",
        },
        primary: {
          100: "#043729",
          200: "#fff5ee",
          300: "rgba(4, 55, 41, 0.10)",
          400: "#f2e9e1",
          500: "#043729",
          600: "#C9A962",
          700: "rgba(4, 55, 41, 0.20)",
          800: "#5A7D7C",
          900: "#fff5ee",
        },
        greenAccent: {
          100: "#302714",
          200: "#574727",
          300: "#80683b",
          400: "#a88a4e",
          500: "#C9A962",
          600: "#d4b66e",
          700: "#dfc27e",
          800: "#ead6a5",
          900: "#fff0cf",
        },
        redAccent: {
          100: "#2c100f",
          200: "#58201e",
          300: "#832f2c",
          400: "#af3f3b",
          500: "#db4f4a",
          600: "#e2726e",
          700: "#e99592",
          800: "#f1b9b7",
          900: "#f8dcdb",
        },
        blueAccent: {
          100: "#0F1C1A",
          200: "#1d3935",
          300: "#31514f",
          400: "#456766",
          500: "#5A7D7C",
          600: "#8B867E",
          700: "#cfc3b8",
          800: "#e8ded5",
          900: "#fff5ee",
        },
        text: {
          100: "#043729",
          200: "#31514f",
          300: "#456766",
          400: "#5A7D7C",
          500: "#8B867E",
          600: "#a99f94",
          700: "#cfc3b8",
          800: "#e8ded5",
          900: "#fff5ee",
        },
      }),
});

export const themeSettings = (mode) => {
  const colors = tokens(mode);
  const isDark = mode === "dark";

  const themePalette = isDark
    ? {
        primary: {
          main: "#C9A962",
          contrastText: "#0F1C1A",
        },
        secondary: {
          main: "#5A7D7C",
          contrastText: "#fff5ee",
        },
        neutral: {
          dark: "#0F1C1A",
          main: "#5A7D7C",
          light: "#fff5ee",
        },
        background: {
          default: "#043729",
          paper: "#0F1C1A",
        },
        text: {
          primary: "#fff5ee",
          secondary: "#8B867E",
          disabled: "#8B867E",
        },
        divider: "rgba(201, 169, 98, 0.25)",
      }
    : {
        primary: {
          main: "#043729",
          contrastText: "#fff5ee",
        },
        secondary: {
          main: "#5A7D7C",
          contrastText: "#fff5ee",
        },
        neutral: {
          dark: "#043729",
          main: "#5A7D7C",
          light: "#fff5ee",
        },
        background: {
          default: "#fff5ee",
          paper: "#f2e9e1",
        },
        text: {
          primary: "#043729",
          secondary: "#5A7D7C",
          disabled: "#8B867E",
        },
        divider: "rgba(4, 55, 41, 0.20)",
      };

  return {
    palette: {
      mode,
      ...themePalette,
    },
    typography: {
      fontFamily: ["Source Sans 3", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 40,
        fontWeight: "bold",
      },
      h2: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 16,
      },
      h6: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 14,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isDark ? "#043729" : "#fff5ee",
            color: isDark ? "#fff5ee" : "#043729",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: "#0F1C1A",
            color: "#fff5ee",
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? "#0F1C1A" : "#f2e9e1",
            color: isDark ? "#fff5ee" : "#043729",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            backgroundColor: isDark
              ? "rgba(255, 245, 238, 0.12)"
              : "rgba(4, 55, 41, 0.10)",
            color: isDark ? "#fff5ee" : "#043729",
          },
          root: {
            borderColor: isDark
              ? "rgba(201, 169, 98, 0.20)"
              : "rgba(4, 55, 41, 0.15)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          containedPrimary: {
            backgroundColor: "#0F2822",
            color: "#0C9A962",
            "&:hover": {
              backgroundColor: "#0F1C1A",
            },
          },
        },
      },
    },
  };
};

// context for light/dark mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return [theme, colorMode];
};