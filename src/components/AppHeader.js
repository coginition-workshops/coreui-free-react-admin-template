import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Badge from '@mui/material/Badge'
import Divider from '@mui/material/Divider'
import ListItemIcon from '@mui/material/ListItemIcon'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsIcon from '@mui/icons-material/Notifications'
import MailIcon from '@mui/icons-material/Mail'
import ListIcon from '@mui/icons-material/List'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import ContrastIcon from '@mui/icons-material/Contrast'
import Link from '@mui/material/Link'

import { AppBreadcrumb } from './index'
import { AppHeaderDropdown } from './header/index'
import { drawerWidth, drawerCollapsedWidth } from '../theme'

const AppHeader = () => {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)

  const dispatch = useDispatch()
  const sidebarOpen = useSelector((state) => state.sidebarOpen)
  const sidebarCollapsed = useSelector((state) => state.sidebarCollapsed)
  const themeMode = useSelector((state) => state.themeMode)

  const currentDrawerWidth = sidebarOpen
    ? sidebarCollapsed
      ? drawerCollapsedWidth
      : drawerWidth
    : 0

  const handleThemeMenuClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleThemeMenuClose = () => {
    setAnchorEl(null)
  }

  const handleThemeChange = (mode) => {
    dispatch({ type: 'SET_THEME_MODE', themeMode: mode })
    handleThemeMenuClose()
  }

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        width: { sm: `calc(100% - ${currentDrawerWidth}px)` },
        ml: { sm: `${currentDrawerWidth}px` },
        transition: (theme) =>
          theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="toggle sidebar"
          edge="start"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
          <Link
            component={NavLink}
            to="/dashboard"
            color="inherit"
            underline="none"
            sx={{ '&:hover': { opacity: 0.8 } }}
          >
            Dashboard
          </Link>
          <Link color="inherit" href="#" underline="none" sx={{ '&:hover': { opacity: 0.8 } }}>
            Users
          </Link>
          <Link color="inherit" href="#" underline="none" sx={{ '&:hover': { opacity: 0.8 } }}>
            Settings
          </Link>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit">
            <Badge badgeContent={4} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit">
            <ListIcon />
          </IconButton>
          <IconButton color="inherit">
            <Badge badgeContent={2} color="error">
              <MailIcon />
            </Badge>
          </IconButton>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          <IconButton color="inherit" onClick={handleThemeMenuClick}>
            {themeMode === 'dark' ? (
              <DarkModeIcon />
            ) : themeMode === 'auto' ? (
              <ContrastIcon />
            ) : (
              <LightModeIcon />
            )}
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleThemeMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <MenuItem onClick={() => handleThemeChange('light')} selected={themeMode === 'light'}>
              <ListItemIcon>
                <LightModeIcon fontSize="small" />
              </ListItemIcon>
              Light
            </MenuItem>
            <MenuItem onClick={() => handleThemeChange('dark')} selected={themeMode === 'dark'}>
              <ListItemIcon>
                <DarkModeIcon fontSize="small" />
              </ListItemIcon>
              Dark
            </MenuItem>
          </Menu>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          <AppHeaderDropdown />
        </Box>
      </Toolbar>
      <Toolbar variant="dense" sx={{ minHeight: 48, borderTop: 1, borderColor: 'divider' }}>
        <AppBreadcrumb />
      </Toolbar>
    </AppBar>
  )
}

export default AppHeader
