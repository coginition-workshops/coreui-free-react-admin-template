import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'

const Toasts = () => {
  const [open, setOpen] = useState(false)
  const [severity, setSeverity] = useState('success')
  const [position, setPosition] = useState({ vertical: 'top', horizontal: 'right' })

  const handleClick = (sev) => {
    setSeverity(sev)
    setOpen(true)
  }

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return
    setOpen(false)
  }

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Toast Notifications" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button variant="contained" color="success" onClick={() => handleClick('success')}>
                Success Toast
              </Button>
              <Button variant="contained" color="info" onClick={() => handleClick('info')}>
                Info Toast
              </Button>
              <Button variant="contained" color="warning" onClick={() => handleClick('warning')}>
                Warning Toast
              </Button>
              <Button variant="contained" color="error" onClick={() => handleClick('error')}>
                Error Toast
              </Button>
            </Box>
            <Snackbar
              open={open}
              autoHideDuration={6000}
              onClose={handleClose}
              anchorOrigin={position}
            >
              <Alert onClose={handleClose} severity={severity} sx={{ width: '100%' }}>
                This is a {severity} message!
              </Alert>
            </Snackbar>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Toast Positions" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'top', horizontal: 'left' })
                  handleClick('info')
                }}
              >
                Top Left
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'top', horizontal: 'center' })
                  handleClick('info')
                }}
              >
                Top Center
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'top', horizontal: 'right' })
                  handleClick('info')
                }}
              >
                Top Right
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'bottom', horizontal: 'left' })
                  handleClick('info')
                }}
              >
                Bottom Left
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'bottom', horizontal: 'center' })
                  handleClick('info')
                }}
              >
                Bottom Center
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setPosition({ vertical: 'bottom', horizontal: 'right' })
                  handleClick('info')
                }}
              >
                Bottom Right
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Toasts
