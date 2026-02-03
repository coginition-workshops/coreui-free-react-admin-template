import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import MuiBreadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

const Breadcrumbs = () => {
  return (
    <Card>
      <CardHeader title="Breadcrumbs" />
      <CardContent>
        <Box sx={{ mb: 3 }}>
          <MuiBreadcrumbs>
            <Typography color="text.primary">Home</Typography>
          </MuiBreadcrumbs>
        </Box>
        <Box sx={{ mb: 3 }}>
          <MuiBreadcrumbs>
            <Link underline="hover" color="inherit" href="#">
              Home
            </Link>
            <Typography color="text.primary">Library</Typography>
          </MuiBreadcrumbs>
        </Box>
        <Box>
          <MuiBreadcrumbs>
            <Link underline="hover" color="inherit" href="#">
              Home
            </Link>
            <Link underline="hover" color="inherit" href="#">
              Library
            </Link>
            <Typography color="text.primary">Data</Typography>
          </MuiBreadcrumbs>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Breadcrumbs
