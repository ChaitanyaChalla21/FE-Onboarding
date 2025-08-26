import React from 'react';
import {
  Typography,
  Grid,
  TextField,
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useBooking } from './BookingContext';
import { Divider } from '@mui/material';
import { Navigate, useNavigate } from 'react-router-dom';

export interface OneWayBookingDetailsData {
  origin: string;
  destination: string;
  departureDate: string;
  noOfPassengers: number;
  languages: string;
  travelClass: string;
}

// ✅ Validation schema
const schema = yup.object({
  origin: yup.string().required('Origin is required'),
  destination: yup.string().required('Destination is required'),
  departureDate: yup.string().required('Departure Date is required'),
  noOfPassengers: yup.number().required('No. of Passengers is required'),
  languages: yup.string().required('Languages Spoken is required'),
  travelClass: yup.string().required('Travel Class is required'),
});

export const OneWayBooking: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const { setCurrentBooking, currentBooking } = useBooking();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OneWayBookingDetailsData>({
    resolver: yupResolver(schema),
    defaultValues: currentBooking.booking || {
      origin: '',
      destination: '',
      departureDate: '',
      noOfPassengers: 0,
      languages: '',
      travelClass: '',
    },
  });
  const navigate =  useNavigate();
  const onSubmit = (data: OneWayBookingDetailsData) => {
    setCurrentBooking({ booking: { ...data, travelType: 'One Way' } });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Booking Details
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 2 }}>
        Choose your trip type, destinations, dates, and travel preferences.
      </Typography>

      <Grid container rowSpacing={3} columnSpacing={3}>
        {/* Origin */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="origin"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.origin}>
                <InputLabel>Origin&nbsp;*</InputLabel>
                <Select {...field} label="Origin *">
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value="CityA">CityA</MenuItem>
                  <MenuItem value="CityB">CityB</MenuItem>
                  {/* Add more cities as needed */}
                </Select>
              </FormControl>
            )}
          />
          <Typography variant="caption" color="error">
            {errors.origin?.message}
          </Typography>
        </Grid>
        {/* Destination */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="destination"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.destination}>
                <InputLabel>Destination&nbsp;*</InputLabel>
                <Select {...field} label="Destination *">
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value="CityA">CityA</MenuItem>
                  <MenuItem value="CityB">CityB</MenuItem>
                  {/* Add more destinations as needed */}
                </Select>
              </FormControl>
            )}
          />
          <Typography variant="caption" color="error">
            {errors.destination?.message}
          </Typography>
        </Grid>
        {/* Departure Date */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="departureDate"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="date"
                label="Departure Date *"
                fullWidth
                InputLabelProps={{ shrink: true }}
                error={!!errors.departureDate}
                helperText={errors.departureDate?.message}
              />
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Divider
            sx={{
              borderColor: '#BCC0C7',
              borderWidth: '1px',
              width: '860px', // As per design
              marginTop: '16px',
              marginBottom: '16px',
            }}
          />
        </Grid>

        {/* No. of Passengers */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="noOfPassengers"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.noOfPassengers}>
                <InputLabel>No. of Passengers&nbsp;*</InputLabel>
                <Select {...field} label="No. of Passengers *">
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <MenuItem key={num} value={String(num)}>
                      {num}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Typography variant="caption" color="error">
            {errors.noOfPassengers?.message}
          </Typography>
        </Grid>
        {/* Languages Spoken */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="languages"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.languages}>
                <InputLabel>Languages Spoken&nbsp;*</InputLabel>
                <Select {...field} label="Languages Spoken *">
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Hindi">Hindi</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                  {/* Add more as needed */}
                </Select>
              </FormControl>
            )}
          />
          <Typography variant="caption" color="error">
            {errors.languages?.message}
          </Typography>
        </Grid>
        {/* Travel Class */}
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="travelClass"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.travelClass}>
                <InputLabel>Travel Class&nbsp;*</InputLabel>
                <Select {...field} label="Travel Class *">
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value="Economy">Economy</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="First">First</MenuItem>
                </Select>
              </FormControl>
            )}
          />
          <Typography variant="caption" color="error">
            {errors.travelClass?.message}
          </Typography>
        </Grid>
      </Grid>
      <Box
        sx={{
          position: 'absolute',
          right: 32,
          bottom: 13,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between', // spread children to edges
          alignItems: 'center',
          width: '900px', // or any width that fits your layout
        }}
      >
        <Button
          sx={{
            color: '#212D98',
            fontWeight: 'bold',
            padding: '13px 40px',
            minWidth: '145px',
            height: '50px',
          }}
          type="button"
          
        >
          Cancel
        </Button>

        <Box sx={{ display: 'flex', gap: '10px' }}>
          <Button
            sx={{
              color: '#212D98',
              borderColor: '#212D98',
              fontWeight: 'bold',
              padding: '13px 40px',
              minWidth: '145px',
              height: '50px',
              borderRadius: '4px',
            }}
            type="button"
            onClick={()=>{
            navigate('/new-booking')
          }}
          >
            Back
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: '#212D98',
              padding: '13px 32px',
              minWidth: '164px',
              height: '50px',
              borderRadius: '4px',
              fontWeight: 'bold',
            }}
          >
            Next
          </Button>
        </Box>
      </Box>
    </form>
  );
};
