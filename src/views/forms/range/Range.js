import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Slider from '@mui/material/Slider'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const Range = () => {
  const [value, setValue] = useState(50)

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Slider" />
          <CardContent>
            <Box sx={{ px: 2 }}>
              <Slider value={value} onChange={(e, v) => setValue(v)} valueLabelDisplay="auto" />
              <Typography variant="body2" color="text.secondary">
                Value: {value}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Disabled Slider" />
          <CardContent>
            <Box sx={{ px: 2 }}>
              <Slider disabled defaultValue={30} />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Slider with Steps" />
          <CardContent>
            <Box sx={{ px: 2 }}>
              <Slider
                defaultValue={30}
                step={10}
                marks
                min={0}
                max={100}
                valueLabelDisplay="auto"
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Range Slider" />
          <CardContent>
            <Box sx={{ px: 2 }}>
              <Slider defaultValue={[20, 40]} valueLabelDisplay="auto" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Colored Sliders" />
          <CardContent>
            <Box sx={{ px: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Slider defaultValue={30} color="primary" />
              <Slider defaultValue={50} color="secondary" />
              <Slider defaultValue={70} color="success" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Range
