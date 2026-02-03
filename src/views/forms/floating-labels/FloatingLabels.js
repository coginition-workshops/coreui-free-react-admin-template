import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'

const FloatingLabels = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Floating Labels" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Email address" variant="outlined" fullWidth />
              <TextField label="Password" type="password" variant="outlined" fullWidth />
              <TextField label="Comments" multiline rows={3} variant="outlined" fullWidth />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Floating Label Select" />
          <CardContent>
            <FormControl fullWidth>
              <InputLabel>Works with selects</InputLabel>
              <Select label="Works with selects" defaultValue="">
                <MenuItem value="">
                  <em>Open this select menu</em>
                </MenuItem>
                <MenuItem value={1}>One</MenuItem>
                <MenuItem value={2}>Two</MenuItem>
                <MenuItem value={3}>Three</MenuItem>
              </Select>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Filled Variant" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Email address" variant="filled" fullWidth />
              <TextField label="Password" type="password" variant="filled" fullWidth />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Standard Variant" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Email address" variant="standard" fullWidth />
              <TextField label="Password" type="password" variant="standard" fullWidth />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default FloatingLabels
