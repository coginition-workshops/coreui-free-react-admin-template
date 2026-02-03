import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Divider from '@mui/material/Divider'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import CloseIcon from '@mui/icons-material/Close'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

import { AppSidebarNav } from './AppSidebarNav'
import { drawerWidth, drawerCollapsedWidth } from '../theme'

import navigation from '../_nav'

const AppSidebar = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const dispatch = useDispatch()
  const sidebarCollapsed = useSelector((state) => state.sidebarCollapsed)
  const sidebarOpen = useSelector((state) => state.sidebarOpen)

  const currentWidth = sidebarCollapsed ? drawerCollapsedWidth : drawerWidth

  const handleDrawerClose = () => {
    dispatch({ type: 'set', sidebarOpen: false })
  }

  const handleToggleCollapse = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR_COLLAPSED' })
  }

  const drawerContent = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'space-between',
          p: 2,
          minHeight: 64,
        }}
      >
        {!sidebarCollapsed && (
          <Typography variant="h6" noWrap component="div" sx={{ color: 'white' }}>
            MUI Admin
          </Typography>
        )}
        {isMobile && (
          <IconButton onClick={handleDrawerClose} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        )}
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />
      <AppSidebarNav items={navigation} collapsed={sidebarCollapsed} />
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />
      <Box
        sx={{
          display: { xs: 'none', lg: 'flex' },
          justifyContent: 'flex-end',
          p: 1,
        }}
      >
        <IconButton onClick={handleToggleCollapse} sx={{ color: 'white' }}>
          {sidebarCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </Box>
    </>
  )

  return (
    <>
      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={handleDrawerClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: currentWidth,
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            overflowX: 'hidden',
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  )
}

export default React.memo(AppSidebar)
