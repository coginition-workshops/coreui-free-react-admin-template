import React from 'react'
import PropTypes from 'prop-types'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler)

const BrandWidget = ({ icon: Icon, color, value, title, chartData, withCharts }) => (
  <Card sx={{ bgcolor: color, color: 'white' }}>
    <CardContent sx={{ pb: 0 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Icon sx={{ fontSize: 48, opacity: 0.8 }} />
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="h5" fontWeight={600}>
            {value}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {title}
          </Typography>
        </Box>
      </Box>
    </CardContent>
    {withCharts && (
      <Box sx={{ height: 70, px: 2, pb: 2 }}>
        <Line
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { display: false }, y: { display: false } },
            elements: {
              line: { borderWidth: 2, tension: 0.4 },
              point: { radius: 0 },
            },
          }}
        />
      </Box>
    )}
  </Card>
)

BrandWidget.propTypes = {
  icon: PropTypes.elementType.isRequired,
  color: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  chartData: PropTypes.object,
  withCharts: PropTypes.bool,
}

const WidgetsBrand = ({ withCharts }) => {
  const widgets = [
    {
      icon: FacebookIcon,
      color: '#3b5998',
      value: '89k',
      title: 'friends',
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          {
            data: [65, 59, 84, 84, 51, 55, 40],
            borderColor: 'rgba(255,255,255,.55)',
            backgroundColor: 'transparent',
          },
        ],
      },
    },
    {
      icon: TwitterIcon,
      color: '#00aced',
      value: '973k',
      title: 'followers',
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          {
            data: [1, 13, 9, 17, 34, 41, 38],
            borderColor: 'rgba(255,255,255,.55)',
            backgroundColor: 'transparent',
          },
        ],
      },
    },
    {
      icon: LinkedInIcon,
      color: '#4875b4',
      value: '500+',
      title: 'contacts',
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          {
            data: [78, 81, 80, 45, 34, 12, 40],
            borderColor: 'rgba(255,255,255,.55)',
            backgroundColor: 'transparent',
          },
        ],
      },
    },
  ]

  return (
    <Grid container spacing={3}>
      {widgets.map((widget, index) => (
        <Grid item xs={12} sm={6} lg={4} key={index}>
          <BrandWidget {...widget} withCharts={withCharts} />
        </Grid>
      ))}
    </Grid>
  )
}

WidgetsBrand.propTypes = {
  withCharts: PropTypes.bool,
}

export default WidgetsBrand
