import React from "react";
import {
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";
import { gridContainerSpacing } from "../../../../styles/commonStyles";

export interface BookingDetailsData {
  origin: string;
  destination: string;
  departureDate: string;
  noOfPassengers: string | number;
  languages: string;
  travelClass: string;
}

interface BookingDetailsProps {
  data: BookingDetailsData;
  onChange: (data: BookingDetailsData) => void;
}
export const BookingDetails: React.FC<BookingDetailsProps> = ({ data, onChange }) => (
  <>
    <Typography variant="h6" fontWeight={600} gutterBottom>Booking Details</Typography>
    <Typography color="textSecondary" sx={{ mb: 2 }}>
      Choose your trip type, destinations, dates, and travel preferences.
    </Typography>
    <Grid >
      <Grid item xs={12} sm={4}>
        <FormControl required fullWidth>
          <InputLabel id="origin-label">Origin</InputLabel>
          <Select
            labelId="origin-label"
            value={data.origin}
            onChange={e => onChange({ ...data, origin: e.target.value })}
            label="Origin"
          >
            <MenuItem value="Delhi">Delhi</MenuItem>
            <MenuItem value="Mumbai">Mumbai</MenuItem>
            <MenuItem value="Hyderabad">Hyderabad</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} sm={4}>
        <FormControl required fullWidth>
          <InputLabel id="destination-label">Destination</InputLabel>
          <Select
            labelId="destination-label"
            value={data.destination}
            onChange={e => onChange({ ...data, destination: e.target.value })}
            label="Destination"
          >
            <MenuItem value="London">London</MenuItem>
            <MenuItem value="New York">New York</MenuItem>
            <MenuItem value="Dubai">Dubai</MenuItem>
          </Select>
        </FormControl>
      </Grid>


      <Grid item xs={12} sm={4}>
        <TextField
          required
          type="date"
          fullWidth
          label="Departure Date"
          InputLabelProps={{ shrink: true }}
          value={data.departureDate}
          onChange={e => onChange({ ...data, departureDate: e.target.value })}
        />
      </Grid>


      <Grid item xs={12} sm={4}>
        <FormControl required fullWidth>
          <InputLabel id="passengers-label">No. of Passengers</InputLabel>
          <Select
            labelId="passengers-label"
            value={data.noOfPassengers}
            onChange={e => onChange({ ...data, noOfPassengers: e.target.value })}
            label="No. of Passengers"
          >
            {[...Array(10)].map((_, i) => (
              <MenuItem key={i} value={i + 1}>{i + 1}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>


      <Grid item xs={12} sm={4}>
        <FormControl required fullWidth>
          <InputLabel id="languages-label">Languages Spoken</InputLabel>
          <Select
            labelId="languages-label"
            value={data.languages}
            onChange={e => onChange({ ...data, languages: e.target.value })}
            label="Languages"
          >
            <MenuItem value="English">English</MenuItem>
            <MenuItem value="Hindi">Hindi</MenuItem>
            <MenuItem value="Others">Others</MenuItem>
          </Select>
        </FormControl>
      </Grid>


      <Grid item xs={12} sm={4}>
        <FormControl required fullWidth>
          <InputLabel id="class-label">Travel Class</InputLabel>
          <Select
            labelId="class-label"
            value={data.travelClass}
            onChange={e => onChange({ ...data, travelClass: e.target.value })}
            label="Travel Class"
          >
            <MenuItem value="Economy">Economy</MenuItem>
            <MenuItem value="Business">Business</MenuItem>
            <MenuItem value="First">First</MenuItem>
          </Select>
        </FormControl>
      </Grid>

    </Grid>
  </>
);
