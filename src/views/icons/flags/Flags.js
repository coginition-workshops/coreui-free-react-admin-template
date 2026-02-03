import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import FlagIcon from '@mui/icons-material/Flag'
import PublicIcon from '@mui/icons-material/Public'
import LanguageIcon from '@mui/icons-material/Language'

const Flags = () => {
  return (
    <Card>
      <CardHeader title="Flag Icons" />
      <CardContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Material UI does not include country flag icons by default. For flag icons, consider using
          a dedicated library like{' '}
          <a href="https://flagicons.lipis.dev/" target="_blank" rel="noreferrer">
            flag-icons
          </a>{' '}
          or{' '}
          <a
            href="https://www.npmjs.com/package/react-world-flags"
            target="_blank"
            rel="noreferrer"
          >
            react-world-flags
          </a>
          .
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Here are some related Material UI icons:
        </Typography>
        <Grid container spacing={2}>
          {[
            { icon: FlagIcon, name: 'Flag' },
            { icon: PublicIcon, name: 'Public' },
            { icon: LanguageIcon, name: 'Language' },
          ].map(({ icon: Icon, name }) => (
            <Grid item xs={6} sm={4} md={3} key={name}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 2,
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              >
                <Icon sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="caption">{name}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default Flags
