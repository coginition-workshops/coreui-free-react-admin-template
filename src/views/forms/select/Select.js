import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MuiSelect from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'

const Select = () => {
  const [value, setValue] = useState('')

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Select" />
          <CardContent>
            <FormControl fullWidth>
              <InputLabel>Select an option</InputLabel>
              <MuiSelect
                value={value}
                label="Select an option"
                onChange={(e) => setValue(e.target.value)}
              >
                <MenuItem value="">
                  <em>Open this select menu</em>
                </MenuItem>
                <MenuItem value={1}>One</MenuItem>
                <MenuItem value={2}>Two</MenuItem>
                <MenuItem value={3}>Three</MenuItem>
              </MuiSelect>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Select Sizes" />
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl size="small" fullWidth>
                <InputLabel>Small</InputLabel>
                <MuiSelect label="Small">
                  <MenuItem value={1}>One</MenuItem>
                  <MenuItem value={2}>Two</MenuItem>
                  <MenuItem value={3}>Three</MenuItem>
                </MuiSelect>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Normal</InputLabel>
                <MuiSelect label="Normal">
                  <MenuItem value={1}>One</MenuItem>
                  <MenuItem value={2}>Two</MenuItem>
                  <MenuItem value={3}>Three</MenuItem>
                </MuiSelect>
              </FormControl>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Disabled Select" />
          <CardContent>
            <FormControl fullWidth disabled>
              <InputLabel>Disabled</InputLabel>
              <MuiSelect label="Disabled">
                <MenuItem value={1}>One</MenuItem>
                <MenuItem value={2}>Two</MenuItem>
                <MenuItem value={3}>Three</MenuItem>
              </MuiSelect>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Select
