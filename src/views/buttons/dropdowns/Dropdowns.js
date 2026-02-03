import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const DropdownButton = ({ label, color = 'primary', variant = 'contained' }) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <Button
        variant={variant}
        color={color}
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {label}
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={handleClose}>Action</MenuItem>
        <MenuItem onClick={handleClose}>Another action</MenuItem>
        <MenuItem onClick={handleClose}>Something else here</MenuItem>
        <Divider />
        <MenuItem onClick={handleClose}>Separated link</MenuItem>
      </Menu>
    </>
  )
}

const Dropdowns = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Dropdown Buttons" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <DropdownButton label="Primary" color="primary" />
              <DropdownButton label="Secondary" color="secondary" />
              <DropdownButton label="Success" color="success" />
              <DropdownButton label="Error" color="error" />
              <DropdownButton label="Warning" color="warning" />
              <DropdownButton label="Info" color="info" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Outlined Dropdowns" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <DropdownButton label="Primary" color="primary" variant="outlined" />
              <DropdownButton label="Secondary" color="secondary" variant="outlined" />
              <DropdownButton label="Success" color="success" variant="outlined" />
              <DropdownButton label="Error" color="error" variant="outlined" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Dropdowns
