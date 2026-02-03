import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Switch from '@mui/material/Switch'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'

const ChecksRadios = () => {
  const [radioValue, setRadioValue] = useState('option1')

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Checkboxes" />
          <CardContent>
            <FormGroup>
              <FormControlLabel control={<Checkbox defaultChecked />} label="Default checkbox" />
              <FormControlLabel control={<Checkbox />} label="Unchecked checkbox" />
              <FormControlLabel control={<Checkbox disabled />} label="Disabled checkbox" />
              <FormControlLabel
                control={<Checkbox disabled checked />}
                label="Disabled checked checkbox"
              />
            </FormGroup>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Radio Buttons" />
          <CardContent>
            <FormControl>
              <FormLabel>Select an option</FormLabel>
              <RadioGroup value={radioValue} onChange={(e) => setRadioValue(e.target.value)}>
                <FormControlLabel value="option1" control={<Radio />} label="Option 1" />
                <FormControlLabel value="option2" control={<Radio />} label="Option 2" />
                <FormControlLabel value="option3" control={<Radio />} label="Option 3" />
                <FormControlLabel value="disabled" control={<Radio disabled />} label="Disabled" />
              </RadioGroup>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Switches" />
          <CardContent>
            <FormGroup>
              <FormControlLabel control={<Switch defaultChecked />} label="Default switch" />
              <FormControlLabel control={<Switch />} label="Unchecked switch" />
              <FormControlLabel control={<Switch disabled />} label="Disabled switch" />
              <FormControlLabel
                control={<Switch disabled checked />}
                label="Disabled checked switch"
              />
            </FormGroup>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardHeader title="Checkbox Colors" />
          <CardContent>
            <FormGroup row>
              <FormControlLabel
                control={<Checkbox defaultChecked color="primary" />}
                label="Primary"
              />
              <FormControlLabel
                control={<Checkbox defaultChecked color="secondary" />}
                label="Secondary"
              />
              <FormControlLabel
                control={<Checkbox defaultChecked color="success" />}
                label="Success"
              />
              <FormControlLabel control={<Checkbox defaultChecked color="error" />} label="Error" />
            </FormGroup>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default ChecksRadios
