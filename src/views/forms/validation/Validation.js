import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'

const Validation = () => {
  const [validated, setValidated] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    city: '',
    state: '',
    zip: '',
    terms: false,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setValidated(true)
  }

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [field]: value })
  }

  const getError = (field) => {
    if (!validated) return false
    if (field === 'terms') return !formData.terms
    return !formData[field]
  }

  const getHelperText = (field) => {
    if (!validated) return ''
    if (field === 'terms') return !formData.terms ? 'You must agree before submitting.' : ''
    return !formData[field] ? 'This field is required.' : ''
  }

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Form Validation" />
          <CardContent>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="First name"
                    fullWidth
                    required
                    value={formData.firstName}
                    onChange={handleChange('firstName')}
                    error={getError('firstName')}
                    helperText={getHelperText('firstName')}
                    color={validated && formData.firstName ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="Last name"
                    fullWidth
                    required
                    value={formData.lastName}
                    onChange={handleChange('lastName')}
                    error={getError('lastName')}
                    helperText={getHelperText('lastName')}
                    color={validated && formData.lastName ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="Username"
                    fullWidth
                    required
                    value={formData.username}
                    onChange={handleChange('username')}
                    error={getError('username')}
                    helperText={getHelperText('username')}
                    color={validated && formData.username ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="City"
                    fullWidth
                    required
                    value={formData.city}
                    onChange={handleChange('city')}
                    error={getError('city')}
                    helperText={getHelperText('city')}
                    color={validated && formData.city ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    label="State"
                    fullWidth
                    required
                    value={formData.state}
                    onChange={handleChange('state')}
                    error={getError('state')}
                    helperText={getHelperText('state')}
                    color={validated && formData.state ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    label="Zip"
                    fullWidth
                    required
                    value={formData.zip}
                    onChange={handleChange('zip')}
                    error={getError('zip')}
                    helperText={getHelperText('zip')}
                    color={validated && formData.zip ? 'success' : undefined}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.terms}
                        onChange={handleChange('terms')}
                        color={getError('terms') ? 'error' : 'primary'}
                      />
                    }
                    label="Agree to terms and conditions"
                  />
                  {getError('terms') && (
                    <Box sx={{ color: 'error.main', fontSize: '0.75rem', ml: 2 }}>
                      {getHelperText('terms')}
                    </Box>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Button type="submit" variant="contained" color="primary">
                    Submit form
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Validation
