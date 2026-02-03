import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Box from '@mui/material/Box'

const Modals = () => {
  const [open, setOpen] = useState(false)
  const [scrollOpen, setScrollOpen] = useState(false)
  const [sizeOpen, setSizeOpen] = useState(false)
  const [maxWidth, setMaxWidth] = useState('sm')

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Basic Modal" />
          <CardContent>
            <Button variant="contained" onClick={() => setOpen(true)}>
              Launch demo modal
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)}>
              <DialogTitle>Modal title</DialogTitle>
              <DialogContent>
                <DialogContentText>
                  Woohoo, you&apos;re reading this text in a modal! This is a basic modal dialog.
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setOpen(false)}>Close</Button>
                <Button variant="contained" onClick={() => setOpen(false)}>
                  Save changes
                </Button>
              </DialogActions>
            </Dialog>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Scrolling Modal" />
          <CardContent>
            <Button variant="contained" onClick={() => setScrollOpen(true)}>
              Launch scrolling modal
            </Button>
            <Dialog open={scrollOpen} onClose={() => setScrollOpen(false)} scroll="paper">
              <DialogTitle>Scrolling Modal</DialogTitle>
              <DialogContent dividers>
                <DialogContentText>
                  {[...Array(20)].map((_, i) => (
                    <p key={i}>
                      Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                      facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                      vestibulum at eros.
                    </p>
                  ))}
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setScrollOpen(false)}>Close</Button>
                <Button variant="contained" onClick={() => setScrollOpen(false)}>
                  Save changes
                </Button>
              </DialogActions>
            </Dialog>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardHeader title="Modal Sizes" />
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {['xs', 'sm', 'md', 'lg', 'xl'].map((size) => (
                <Button
                  key={size}
                  variant="outlined"
                  onClick={() => {
                    setMaxWidth(size)
                    setSizeOpen(true)
                  }}
                >
                  {size.toUpperCase()} Modal
                </Button>
              ))}
            </Box>
            <Dialog
              open={sizeOpen}
              onClose={() => setSizeOpen(false)}
              maxWidth={maxWidth}
              fullWidth
            >
              <DialogTitle>{maxWidth.toUpperCase()} Modal</DialogTitle>
              <DialogContent>
                <DialogContentText>
                  This is a {maxWidth} sized modal dialog. You can set different max widths for
                  different use cases.
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setSizeOpen(false)}>Close</Button>
              </DialogActions>
            </Dialog>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Modals
