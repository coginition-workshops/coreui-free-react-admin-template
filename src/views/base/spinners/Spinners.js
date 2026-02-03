import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'

const Spinners = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Circular Progress" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <CircularProgress />
              <CircularProgress color="secondary" />
              <CircularProgress color="success" />
              <CircularProgress color="error" />
              <CircularProgress color="warning" />
              <CircularProgress color="info" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Spinner Sizes" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CircularProgress size={20} />
              <CircularProgress size={30} />
              <CircularProgress size={40} />
              <CircularProgress size={50} />
              <CircularProgress size={60} />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Determinate Progress" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <CircularProgress variant="determinate" value={25} />
              <CircularProgress variant="determinate" value={50} />
              <CircularProgress variant="determinate" value={75} />
              <CircularProgress variant="determinate" value={100} />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Spinners
