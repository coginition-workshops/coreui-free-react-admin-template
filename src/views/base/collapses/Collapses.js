import React, { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Collapse from '@mui/material/Collapse'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'

const Collapses = () => {
  const [open, setOpen] = useState(false)

  return (
    <Card>
      <CardHeader title="Collapse" />
      <CardContent>
        <Button variant="contained" onClick={() => setOpen(!open)} sx={{ mb: 2 }}>
          Toggle Collapse
        </Button>
        <Collapse in={open}>
          <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.100' }}>
            <Box>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson
              ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt
              sapiente ea proident.
            </Box>
          </Paper>
        </Collapse>
      </CardContent>
    </Card>
  )
}

export default Collapses
