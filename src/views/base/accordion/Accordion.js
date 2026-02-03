import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import MuiAccordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

const Accordion = () => {
  return (
    <Card>
      <CardHeader title="Accordion" />
      <CardContent>
        <MuiAccordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Accordion Item #1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              This is the first item&apos;s accordion body. It is shown by default.
            </Typography>
          </AccordionDetails>
        </MuiAccordion>
        <MuiAccordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Accordion Item #2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              This is the second item&apos;s accordion body. It is hidden by default.
            </Typography>
          </AccordionDetails>
        </MuiAccordion>
        <MuiAccordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Accordion Item #3</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              This is the third item&apos;s accordion body. It is hidden by default.
            </Typography>
          </AccordionDetails>
        </MuiAccordion>
      </CardContent>
    </Card>
  )
}

export default Accordion
