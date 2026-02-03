import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Popover from '@mui/material/Popover'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

const PopoverButton = ({ label, placement }) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)

  return (
    <>
      <Button variant="contained" onClick={handleClick} sx={{ m: 1 }}>
        {label}
      </Button>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: placement === 'top' ? 'top' : placement === 'bottom' ? 'bottom' : 'center',
          horizontal: placement === 'left' ? 'left' : placement === 'right' ? 'right' : 'center',
        }}
        transformOrigin={{
          vertical: placement === 'top' ? 'bottom' : placement === 'bottom' ? 'top' : 'center',
          horizontal: placement === 'left' ? 'right' : placement === 'right' ? 'left' : 'center',
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Popover Title
          </Typography>
          <Typography variant="body2">
            And here&apos;s some amazing content. It&apos;s very engaging.
          </Typography>
        </Box>
      </Popover>
    </>
  )
}

const Popovers = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Popovers" />
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Click the buttons below to see popovers in different positions.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
              <PopoverButton label="Popover on top" placement="top" />
              <PopoverButton label="Popover on right" placement="right" />
              <PopoverButton label="Popover on bottom" placement="bottom" />
              <PopoverButton label="Popover on left" placement="left" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Popovers
