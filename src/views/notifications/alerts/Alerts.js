import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Box from '@mui/material/Box'

const Alerts = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Alerts" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Alert severity="success">This is a success alert.</Alert>
              <Alert severity="info">This is an info alert.</Alert>
              <Alert severity="warning">This is a warning alert.</Alert>
              <Alert severity="error">This is an error alert.</Alert>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Alerts with Title" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Alert severity="success">
                <AlertTitle>Success</AlertTitle>
                This is a success alert with a title.
              </Alert>
              <Alert severity="info">
                <AlertTitle>Info</AlertTitle>
                This is an info alert with a title.
              </Alert>
              <Alert severity="warning">
                <AlertTitle>Warning</AlertTitle>
                This is a warning alert with a title.
              </Alert>
              <Alert severity="error">
                <AlertTitle>Error</AlertTitle>
                This is an error alert with a title.
              </Alert>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Outlined Alerts" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Alert variant="outlined" severity="success">
                This is an outlined success alert.
              </Alert>
              <Alert variant="outlined" severity="info">
                This is an outlined info alert.
              </Alert>
              <Alert variant="outlined" severity="warning">
                This is an outlined warning alert.
              </Alert>
              <Alert variant="outlined" severity="error">
                This is an outlined error alert.
              </Alert>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Filled Alerts" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Alert variant="filled" severity="success">
                This is a filled success alert.
              </Alert>
              <Alert variant="filled" severity="info">
                This is a filled info alert.
              </Alert>
              <Alert variant="filled" severity="warning">
                This is a filled warning alert.
              </Alert>
              <Alert variant="filled" severity="error">
                This is a filled error alert.
              </Alert>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Alerts
