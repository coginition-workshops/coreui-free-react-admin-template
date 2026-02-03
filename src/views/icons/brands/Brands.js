import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import YouTubeIcon from '@mui/icons-material/YouTube'
import GitHubIcon from '@mui/icons-material/GitHub'
import GoogleIcon from '@mui/icons-material/Google'
import AppleIcon from '@mui/icons-material/Apple'
import AndroidIcon from '@mui/icons-material/Android'
import RedditIcon from '@mui/icons-material/Reddit'
import PinterestIcon from '@mui/icons-material/Pinterest'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'

const brandIcons = [
  { icon: FacebookIcon, name: 'Facebook', color: '#1877F2' },
  { icon: TwitterIcon, name: 'Twitter', color: '#1DA1F2' },
  { icon: InstagramIcon, name: 'Instagram', color: '#E4405F' },
  { icon: LinkedInIcon, name: 'LinkedIn', color: '#0A66C2' },
  { icon: YouTubeIcon, name: 'YouTube', color: '#FF0000' },
  { icon: GitHubIcon, name: 'GitHub', color: '#181717' },
  { icon: GoogleIcon, name: 'Google', color: '#4285F4' },
  { icon: AppleIcon, name: 'Apple', color: '#000000' },
  { icon: AndroidIcon, name: 'Android', color: '#3DDC84' },
  { icon: RedditIcon, name: 'Reddit', color: '#FF4500' },
  { icon: PinterestIcon, name: 'Pinterest', color: '#BD081C' },
  { icon: WhatsAppIcon, name: 'WhatsApp', color: '#25D366' },
]

const Brands = () => {
  return (
    <Card>
      <CardHeader title="Brand Icons" />
      <CardContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Material UI includes popular brand icons. Here are some commonly used ones.
        </Typography>
        <Grid container spacing={2}>
          {brandIcons.map(({ icon: Icon, name, color }) => (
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
                <Icon sx={{ fontSize: 32, mb: 1, color }} />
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

export default Brands
