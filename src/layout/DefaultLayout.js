import React from 'react'
import Box from '@mui/material/Box'
import { useSelector } from 'react-redux'
import { AppContent, AppSidebar, AppFooter, AppHeader } from '../components/index'
import { drawerWidth, drawerCollapsedWidth } from '../theme'

const DefaultLayout = () => {
  const sidebarOpen = useSelector((state) => state.sidebarOpen)
  const sidebarCollapsed = useSelector((state) => state.sidebarCollapsed)

  const currentDrawerWidth = sidebarOpen
    ? sidebarCollapsed
      ? drawerCollapsedWidth
      : drawerWidth
    : 0

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppSidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: { sm: `calc(100% - ${currentDrawerWidth}px)` },
          ml: { sm: `${currentDrawerWidth}px` },
          transition: (theme) =>
            theme.transitions.create(['margin', 'width'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
        }}
      >
        <AppHeader />
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <AppContent />
        </Box>
        <AppFooter />
      </Box>
    </Box>
  )
}

export default DefaultLayout
