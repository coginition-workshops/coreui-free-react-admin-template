import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import LinearProgress from '@mui/material/LinearProgress'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const Progress = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Progress" />
          <CardContent>
            <Box sx={{ mb: 2 }}>
              <LinearProgress variant="determinate" value={0} sx={{ mb: 2 }} />
              <LinearProgress variant="determinate" value={25} sx={{ mb: 2 }} />
              <LinearProgress variant="determinate" value={50} sx={{ mb: 2 }} />
              <LinearProgress variant="determinate" value={75} sx={{ mb: 2 }} />
              <LinearProgress variant="determinate" value={100} />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Progress with Labels" />
          <CardContent>
            {[25, 50, 75].map((value) => (
              <Box key={value} sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ width: '100%', mr: 1 }}>
                  <LinearProgress variant="determinate" value={value} />
                </Box>
                <Box sx={{ minWidth: 35 }}>
                  <Typography variant="body2" color="text.secondary">
                    {value}%
                  </Typography>
                </Box>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Colored Progress" />
          <CardContent>
            <LinearProgress variant="determinate" value={25} color="primary" sx={{ mb: 2 }} />
            <LinearProgress variant="determinate" value={50} color="secondary" sx={{ mb: 2 }} />
            <LinearProgress variant="determinate" value={75} color="success" sx={{ mb: 2 }} />
            <LinearProgress variant="determinate" value={100} color="error" />
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Indeterminate Progress" />
          <CardContent>
            <LinearProgress sx={{ mb: 2 }} />
            <LinearProgress color="secondary" sx={{ mb: 2 }} />
            <LinearProgress color="success" />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Progress
