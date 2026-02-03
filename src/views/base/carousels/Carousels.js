import React, { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

const slides = [
  { title: 'First slide', color: 'primary.main' },
  { title: 'Second slide', color: 'secondary.main' },
  { title: 'Third slide', color: 'success.main' },
]

const Carousels = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  return (
    <Card>
      <CardHeader title="Carousel" />
      <CardContent>
        <Box sx={{ position: 'relative' }}>
          <Box
            sx={{
              height: 300,
              bgcolor: slides[activeIndex].color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 1,
            }}
          >
            <Typography variant="h4" color="white">
              {slides[activeIndex].title}
            </Typography>
          </Box>
          <IconButton
            sx={{
              position: 'absolute',
              left: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255,255,255,0.8)',
            }}
            onClick={handlePrev}
          >
            <ChevronLeftIcon />
          </IconButton>
          <IconButton
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255,255,255,0.8)',
            }}
            onClick={handleNext}
          >
            <ChevronRightIcon />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, gap: 1 }}>
          {slides.map((_, index) => (
            <Box
              key={index}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: index === activeIndex ? 'primary.main' : 'grey.400',
                cursor: 'pointer',
              }}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}

export default Carousels
