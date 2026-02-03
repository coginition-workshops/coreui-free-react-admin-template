import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Tooltip from '@mui/material/Tooltip'
import Box from '@mui/material/Box'

const Tooltips = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Tooltip Positions" />
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Tooltip title="Tooltip on top" placement="top">
                <Button variant="outlined">Top</Button>
              </Tooltip>
              <Tooltip title="Tooltip on right" placement="right">
                <Button variant="outlined">Right</Button>
              </Tooltip>
              <Tooltip title="Tooltip on bottom" placement="bottom">
                <Button variant="outlined">Bottom</Button>
              </Tooltip>
              <Tooltip title="Tooltip on left" placement="left">
                <Button variant="outlined">Left</Button>
              </Tooltip>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Tooltip Variants" />
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Tooltip title="Default tooltip">
                <Button variant="contained">Default</Button>
              </Tooltip>
              <Tooltip title="Arrow tooltip" arrow>
                <Button variant="contained">With Arrow</Button>
              </Tooltip>
              <Tooltip title="Follow cursor" followCursor>
                <Button variant="contained">Follow Cursor</Button>
              </Tooltip>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Tooltips
