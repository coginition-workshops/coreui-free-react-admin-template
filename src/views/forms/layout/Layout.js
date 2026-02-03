import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'

const Layout = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Form Grid" />
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField label="First name" fullWidth />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField label="Last name" fullWidth />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Address" fullWidth />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField label="City" fullWidth />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField label="State" fullWidth />
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField label="Zip" fullWidth />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel control={<Checkbox />} label="Check me out" />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" color="primary">
                  Submit
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Horizontal Form" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={3}>
                  <Box component="label" sx={{ fontWeight: 500 }}>
                    Email
                  </Box>
                </Grid>
                <Grid item xs={12} sm={9}>
                  <TextField size="small" fullWidth placeholder="Email" />
                </Grid>
              </Grid>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={3}>
                  <Box component="label" sx={{ fontWeight: 500 }}>
                    Password
                  </Box>
                </Grid>
                <Grid item xs={12} sm={9}>
                  <TextField size="small" fullWidth type="password" placeholder="Password" />
                </Grid>
              </Grid>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={{ offset: 3 }}>
                  <Button variant="contained" color="primary">
                    Sign in
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Inline Form" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <TextField size="small" placeholder="Username" />
              <TextField size="small" type="password" placeholder="Password" />
              <FormControlLabel control={<Checkbox size="small" />} label="Remember me" />
              <Button variant="contained" color="primary">
                Submit
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Layout
