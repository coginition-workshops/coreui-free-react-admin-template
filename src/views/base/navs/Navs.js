import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import HomeIcon from '@mui/icons-material/Home'
import FavoriteIcon from '@mui/icons-material/Favorite'
import PersonIcon from '@mui/icons-material/Person'

const Navs = () => {
  const [tabValue, setTabValue] = useState(0)
  const [navValue, setNavValue] = useState(0)

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Tabs" />
          <CardContent>
            <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
              <Tab label="Active" />
              <Tab label="Link" />
              <Tab label="Another Link" />
              <Tab label="Disabled" disabled />
            </Tabs>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Centered Tabs" />
          <CardContent>
            <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} centered>
              <Tab label="Active" />
              <Tab label="Link" />
              <Tab label="Another Link" />
            </Tabs>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Vertical Tabs" />
          <CardContent>
            <Tabs
              value={tabValue}
              onChange={(e, v) => setTabValue(v)}
              orientation="vertical"
              sx={{ borderRight: 1, borderColor: 'divider' }}
            >
              <Tab label="Active" />
              <Tab label="Link" />
              <Tab label="Another Link" />
              <Tab label="Disabled" disabled />
            </Tabs>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Bottom Navigation" />
          <CardContent>
            <BottomNavigation
              value={navValue}
              onChange={(e, v) => setNavValue(v)}
              showLabels
              sx={{ bgcolor: 'background.paper' }}
            >
              <BottomNavigationAction label="Home" icon={<HomeIcon />} />
              <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
              <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
            </BottomNavigation>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Navs
