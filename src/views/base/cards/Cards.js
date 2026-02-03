import React from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import CardActions from '@mui/material/CardActions'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

const Cards = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6} lg={4}>
        <Card>
          <CardHeader title="Card title" subheader="Card subtitle" />
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Go somewhere</Button>
          </CardActions>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card>
          <CardMedia
            component="div"
            sx={{ height: 140, bgcolor: 'primary.main' }}
            title="Card image"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              Card with Image
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Share</Button>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
          <CardHeader title="Primary Card" />
          <CardContent>
            <Typography variant="body2">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ bgcolor: 'success.main', color: 'white' }}>
          <CardHeader title="Success Card" />
          <CardContent>
            <Typography variant="body2">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ bgcolor: 'error.main', color: 'white' }}>
          <CardHeader title="Error Card" />
          <CardContent>
            <Typography variant="body2">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ bgcolor: 'warning.main', color: 'white' }}>
          <CardHeader title="Warning Card" />
          <CardContent>
            <Typography variant="body2">
              Some quick example text to build on the card title and make up the bulk of the
              card&apos;s content.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Cards
