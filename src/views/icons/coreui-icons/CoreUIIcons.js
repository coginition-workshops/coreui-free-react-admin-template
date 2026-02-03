import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import HomeIcon from '@mui/icons-material/Home'
import SettingsIcon from '@mui/icons-material/Settings'
import PersonIcon from '@mui/icons-material/Person'
import SearchIcon from '@mui/icons-material/Search'
import NotificationsIcon from '@mui/icons-material/Notifications'
import MailIcon from '@mui/icons-material/Mail'
import FavoriteIcon from '@mui/icons-material/Favorite'
import StarIcon from '@mui/icons-material/Star'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import MoreVertIcon from '@mui/icons-material/MoreVert'

const icons = [
  { icon: HomeIcon, name: 'Home' },
  { icon: SettingsIcon, name: 'Settings' },
  { icon: PersonIcon, name: 'Person' },
  { icon: SearchIcon, name: 'Search' },
  { icon: NotificationsIcon, name: 'Notifications' },
  { icon: MailIcon, name: 'Mail' },
  { icon: FavoriteIcon, name: 'Favorite' },
  { icon: StarIcon, name: 'Star' },
  { icon: DeleteIcon, name: 'Delete' },
  { icon: EditIcon, name: 'Edit' },
  { icon: AddIcon, name: 'Add' },
  { icon: RemoveIcon, name: 'Remove' },
  { icon: CheckIcon, name: 'Check' },
  { icon: CloseIcon, name: 'Close' },
  { icon: MenuIcon, name: 'Menu' },
  { icon: MoreVertIcon, name: 'MoreVert' },
]

const CoreUIIcons = () => {
  return (
    <Card>
      <CardHeader title="Material UI Icons" />
      <CardContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Material UI provides over 2,100 official Material icons. Here are some commonly used ones.
          Visit{' '}
          <a href="https://mui.com/material-ui/material-icons/" target="_blank" rel="noreferrer">
            MUI Icons
          </a>{' '}
          for the full list.
        </Typography>
        <Grid container spacing={2}>
          {icons.map(({ icon: Icon, name }) => (
            <Grid item xs={6} sm={4} md={3} lg={2} key={name}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 2,
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <Icon sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="caption" noWrap>
                  {name}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default CoreUIIcons
