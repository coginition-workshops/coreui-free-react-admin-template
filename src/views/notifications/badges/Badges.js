import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Badge from '@mui/material/Badge'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import MailIcon from '@mui/icons-material/Mail'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

const Badges = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Chip Badges" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label="Primary" color="primary" />
              <Chip label="Secondary" color="secondary" />
              <Chip label="Success" color="success" />
              <Chip label="Error" color="error" />
              <Chip label="Warning" color="warning" />
              <Chip label="Info" color="info" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Outlined Chips" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label="Primary" color="primary" variant="outlined" />
              <Chip label="Secondary" color="secondary" variant="outlined" />
              <Chip label="Success" color="success" variant="outlined" />
              <Chip label="Error" color="error" variant="outlined" />
              <Chip label="Warning" color="warning" variant="outlined" />
              <Chip label="Info" color="info" variant="outlined" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Icon Badges" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Badge badgeContent={4} color="primary">
                <MailIcon color="action" />
              </Badge>
              <Badge badgeContent={10} color="secondary">
                <NotificationsIcon color="action" />
              </Badge>
              <Badge badgeContent={100} max={99} color="error">
                <ShoppingCartIcon color="action" />
              </Badge>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Badge Variants" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Badge badgeContent={4} color="primary">
                <IconButton>
                  <MailIcon />
                </IconButton>
              </Badge>
              <Badge variant="dot" color="error">
                <IconButton>
                  <NotificationsIcon />
                </IconButton>
              </Badge>
              <Badge badgeContent={0} showZero color="primary">
                <IconButton>
                  <ShoppingCartIcon />
                </IconButton>
              </Badge>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Badges
