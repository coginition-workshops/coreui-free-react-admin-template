import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import MuiTabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const TabPanel = ({ children, value, index }) => (
  <div role="tabpanel" hidden={value !== index}>
    {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
  </div>
)

const Tabs = () => {
  const [value1, setValue1] = useState(0)
  const [value2, setValue2] = useState(0)

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Tabs" />
          <CardContent>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <MuiTabs value={value1} onChange={(e, v) => setValue1(v)}>
                <Tab label="Home" />
                <Tab label="Profile" />
                <Tab label="Contact" />
              </MuiTabs>
            </Box>
            <TabPanel value={value1} index={0}>
              <Typography>
                Home tab content. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Typography>
            </TabPanel>
            <TabPanel value={value1} index={1}>
              <Typography>
                Profile tab content. Sed do eiusmod tempor incididunt ut labore.
              </Typography>
            </TabPanel>
            <TabPanel value={value1} index={2}>
              <Typography>
                Contact tab content. Ut enim ad minim veniam, quis nostrud exercitation.
              </Typography>
            </TabPanel>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Scrollable Tabs" />
          <CardContent>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <MuiTabs
                value={value2}
                onChange={(e, v) => setValue2(v)}
                variant="scrollable"
                scrollButtons="auto"
              >
                <Tab label="Item One" />
                <Tab label="Item Two" />
                <Tab label="Item Three" />
                <Tab label="Item Four" />
                <Tab label="Item Five" />
                <Tab label="Item Six" />
                <Tab label="Item Seven" />
              </MuiTabs>
            </Box>
            <TabPanel value={value2} index={0}>
              <Typography>Content for Item One</Typography>
            </TabPanel>
            <TabPanel value={value2} index={1}>
              <Typography>Content for Item Two</Typography>
            </TabPanel>
            <TabPanel value={value2} index={2}>
              <Typography>Content for Item Three</Typography>
            </TabPanel>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Tabs
