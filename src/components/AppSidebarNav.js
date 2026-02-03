import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import PropTypes from 'prop-types'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Collapse from '@mui/material/Collapse'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import ExpandLess from '@mui/icons-material/ExpandLess'
import ExpandMore from '@mui/icons-material/ExpandMore'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'

export const AppSidebarNav = ({ items, collapsed }) => {
  const location = useLocation()
  const [openGroups, setOpenGroups] = useState({})

  const handleGroupClick = (name) => {
    setOpenGroups((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  const isActive = (to) => {
    return location.pathname === to || location.pathname.startsWith(to + '/')
  }

  const renderNavItem = (item, index, indent = false) => {
    if (item.title) {
      return (
        <Typography
          key={index}
          variant="overline"
          sx={{
            px: 3,
            py: 1.5,
            display: collapsed ? 'none' : 'block',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
        >
          {item.title}
        </Typography>
      )
    }

    const Icon = item.icon
    const hasChildren = item.items && item.items.length > 0
    const isOpen = openGroups[item.name]
    const active = item.to && isActive(item.to)

    if (hasChildren) {
      return (
        <React.Fragment key={index}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleGroupClick(item.name)}
              sx={{
                minHeight: 48,
                justifyContent: collapsed ? 'center' : 'initial',
                px: 2.5,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              {Icon && (
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 3,
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.7)',
                  }}
                >
                  <Icon />
                </ListItemIcon>
              )}
              {!collapsed && (
                <>
                  <ListItemText primary={item.name} sx={{ color: 'rgba(255,255,255,0.87)' }} />
                  {isOpen ? (
                    <ExpandLess sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  ) : (
                    <ExpandMore sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  )}
                </>
              )}
            </ListItemButton>
          </ListItem>
          {!collapsed && (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {item.items.map((child, childIndex) =>
                  renderNavItem(child, `${index}-${childIndex}`, true),
                )}
              </List>
            </Collapse>
          )}
        </React.Fragment>
      )
    }

    const linkProps = item.href
      ? { component: 'a', href: item.href, target: '_blank', rel: 'noopener noreferrer' }
      : item.to
        ? { component: NavLink, to: item.to }
        : {}

    return (
      <ListItem key={index} disablePadding>
        <ListItemButton
          {...linkProps}
          sx={{
            minHeight: 48,
            justifyContent: collapsed ? 'center' : 'initial',
            px: 2.5,
            pl: indent && !collapsed ? 4 : 2.5,
            backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'transparent',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.08)',
            },
          }}
        >
          {Icon ? (
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: collapsed ? 0 : 3,
                justifyContent: 'center',
                color: active ? 'primary.main' : 'rgba(255,255,255,0.7)',
              }}
            >
              <Icon />
            </ListItemIcon>
          ) : indent && !collapsed ? (
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: 3,
                justifyContent: 'center',
                color: active ? 'primary.main' : 'rgba(255,255,255,0.5)',
              }}
            >
              <FiberManualRecordIcon sx={{ fontSize: 8 }} />
            </ListItemIcon>
          ) : null}
          {!collapsed && (
            <>
              <ListItemText
                primary={item.name}
                sx={{
                  color: active ? 'white' : 'rgba(255,255,255,0.87)',
                  '& .MuiTypography-root': {
                    fontWeight: active ? 600 : 400,
                  },
                }}
              />
              {item.badge && (
                <Chip
                  label={item.badge.text}
                  size="small"
                  color={item.badge.color === 'info' ? 'info' : 'default'}
                  sx={{ ml: 1, height: 20, fontSize: '0.7rem' }}
                />
              )}
            </>
          )}
        </ListItemButton>
      </ListItem>
    )
  }

  return (
    <Box sx={{ overflow: 'auto', flexGrow: 1 }}>
      <List>{items && items.map((item, index) => renderNavItem(item, index))}</List>
    </Box>
  )
}

AppSidebarNav.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any).isRequired,
  collapsed: PropTypes.bool,
}
