import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ListItemButton from '@mui/material/ListItemButton'
import Chip from '@mui/material/Chip'

const ListGroups = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic List" />
          <CardContent>
            <List sx={{ bgcolor: 'background.paper' }}>
              <ListItem divider>
                <ListItemText primary="Cras justo odio" />
              </ListItem>
              <ListItem divider>
                <ListItemText primary="Dapibus ac facilisis in" />
              </ListItem>
              <ListItem divider>
                <ListItemText primary="Morbi leo risus" />
              </ListItem>
              <ListItem divider>
                <ListItemText primary="Porta ac consectetur ac" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Vestibulum at eros" />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="List with Badges" />
          <CardContent>
            <List sx={{ bgcolor: 'background.paper' }}>
              <ListItem divider secondaryAction={<Chip label="14" color="primary" size="small" />}>
                <ListItemText primary="Cras justo odio" />
              </ListItem>
              <ListItem divider secondaryAction={<Chip label="2" color="primary" size="small" />}>
                <ListItemText primary="Dapibus ac facilisis in" />
              </ListItem>
              <ListItem secondaryAction={<Chip label="1" color="primary" size="small" />}>
                <ListItemText primary="Morbi leo risus" />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Clickable List" />
          <CardContent>
            <List sx={{ bgcolor: 'background.paper' }}>
              <ListItemButton divider selected>
                <ListItemText primary="Cras justo odio" />
              </ListItemButton>
              <ListItemButton divider>
                <ListItemText primary="Dapibus ac facilisis in" />
              </ListItemButton>
              <ListItemButton divider>
                <ListItemText primary="Morbi leo risus" />
              </ListItemButton>
              <ListItemButton disabled>
                <ListItemText primary="Disabled item" />
              </ListItemButton>
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default ListGroups
