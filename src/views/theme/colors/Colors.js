import React from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

const ThemeColor = ({ color, title }) => (
  <Box
    sx={{
      p: 3,
      bgcolor: `${color}.main`,
      color: 'white',
      borderRadius: 1,
      mb: 2,
    }}
  >
    <Typography variant="subtitle1" fontWeight={600}>
      {title}
    </Typography>
    <Typography variant="body2">{color}.main</Typography>
  </Box>
)

const Colors = () => {
  const colors = [
    { color: 'primary', title: 'Primary' },
    { color: 'secondary', title: 'Secondary' },
    { color: 'success', title: 'Success' },
    { color: 'error', title: 'Error' },
    { color: 'warning', title: 'Warning' },
    { color: 'info', title: 'Info' },
  ]

  return (
    <>
      <Card sx={{ mb: 4 }}>
        <CardHeader title="Theme Colors" />
        <CardContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Material UI provides a rich color palette that can be customized through the theme.
          </Typography>
          <Grid container spacing={3}>
            {colors.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.color}>
                <ThemeColor {...item} />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Grays" />
        <CardContent>
          <Grid container spacing={2}>
            {['#212121', '#424242', '#616161', '#757575', '#9e9e9e', '#bdbdbd', '#e0e0e0'].map(
              (gray, index) => (
                <Grid item xs={6} sm={4} md={3} lg={2} key={index}>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: gray,
                      color: index < 4 ? 'white' : 'black',
                      borderRadius: 1,
                      textAlign: 'center',
                    }}
                  >
                    <Typography variant="caption">{gray}</Typography>
                  </Box>
                </Grid>
              ),
            )}
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default Colors
