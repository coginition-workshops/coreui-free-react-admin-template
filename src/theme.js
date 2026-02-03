import { createTheme } from '@mui/material/styles'

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#321fdb',
        light: '#5c4cdb',
        dark: '#2819b0',
      },
      secondary: {
        main: '#9da5b1',
        light: '#b1b7c1',
        dark: '#7a828e',
      },
      success: {
        main: '#2eb85c',
        light: '#51c97c',
        dark: '#259349',
      },
      info: {
        main: '#39f',
        light: '#66b0ff',
        dark: '#2a7acc',
      },
      warning: {
        main: '#f9b115',
        light: '#fac043',
        dark: '#c78e11',
      },
      error: {
        main: '#e55353',
        light: '#ea7575',
        dark: '#b74242',
      },
      background: {
        default: mode === 'light' ? '#ebedef' : '#212631',
        paper: mode === 'light' ? '#ffffff' : '#282d37',
      },
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
      ].join(','),
    },
    components: {
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: mode === 'light' ? '#3c4b64' : '#212631',
            color: 'rgba(255, 255, 255, 0.87)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: mode === 'light' ? '#ffffff' : '#282d37',
            color: mode === 'light' ? '#3c4b64' : '#ffffff',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
          },
        },
      },
    },
  })

export const drawerWidth = 256
export const drawerCollapsedWidth = 56
