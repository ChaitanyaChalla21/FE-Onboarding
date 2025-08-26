import React from 'react';
import {
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Box,
  Divider,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useBooking } from './BookingContext'; // adjust path

// Validation Schema
const schema = yup.object().shape({
  routes: yup.array().of(
    yup.object().shape({
      origin: yup.string().required('Origin is required'),
      destination: yup.string().required('Destination is required'),
      departureDate: yup.string().required('Departure date is required'),
      returnDate: yup
        .string()
        .required('Return date is required')
        .test(
          'return-after-departure',
          'Return date cannot be before departure date',
          function (value) {
            const { departureDate } = this.parent;
            return (
              !departureDate ||
              !value ||
              new Date(value) >= new Date(departureDate)
            );
          }
        ),
    })
  ),
  noOfPassengers: yup
    .number()
    .typeError('Number of passengers is required')
    .min(1, 'At least 1 passenger required')
    .max(10, 'Maximum 10 passengers allowed')
    .required('Number of passengers is required'),
  languages: yup.string().required('Languages spoken is required'),
  travelClass: yup.string().required('Travel class is required'),
});

export const MultiWayBooking = ({ onNext }: { onNext: () => void }) => {
  const { currentBooking, setCurrentBooking } = useBooking();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: currentBooking.booking || {
      routes: [
        {
          origin: '',
          destination: '',
          departureDate: '',
          returnDate: '',
        },
      ],
      noOfPassengers: '',
      languages: '',
      travelClass: '',
    },
  });

  const { fields, append } = useFieldArray({
    control,
    name: 'routes',
  });

  const onSubmit = (data: any) => {
    setCurrentBooking({ booking: data });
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

      {fields.map((field, index) => (
        <Grid container spacing={2} key={field.id} sx={{ mb: 1 }}>
          <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
            <Controller
              name={`routes[${index}].origin`}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  required
                  label="Origin"
                  error={!!errors.routes?.[index]?.origin}
                  helperText={errors.routes?.[index]?.origin?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
            <Controller
              name={`routes[${index}].destination`}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  required
                  label="Destination"
                  error={!!errors.routes?.[index]?.destination}
                  helperText={errors.routes?.[index]?.destination?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
            <Controller
              name={`routes[${index}].departureDate`}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="date"
                  fullWidth
                  required
                  label="Departure Date"
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.routes?.[index]?.departureDate}
                  helperText={errors.routes?.[index]?.departureDate?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
            <Controller
              name={`routes[${index}].returnDate`}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="date"
                  fullWidth
                  required
                  label="Return Date"
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.routes?.[index]?.returnDate}
                  helperText={errors.routes?.[index]?.returnDate?.message}
                />
              )}
            />
          </Grid>
        </Grid>
      ))}

      <Box mb={2}>
        <Button
          type="button"
          startIcon={<AddIcon />}
          onClick={() =>
            append({
              origin: '',
              destination: '',
              departureDate: '',
              returnDate: '',
            })
          }
        >
          Add City
        </Button>
      </Box>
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
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="noOfPassengers"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                fullWidth
                label="No. of Passengers"
                required
                error={!!errors.noOfPassengers}
                helperText={errors.noOfPassengers?.message}
              >
                {[...Array(10)].map((_, i) => (
                  <MenuItem key={i + 1} value={i + 1}>
                    {i + 1}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="languages"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                fullWidth
                label="Languages Spoken"
                required
                error={!!errors.languages}
                helperText={errors.languages?.message}
              >
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="Hindi">Hindi</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </TextField>
            )}
          />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
          <Controller
            name="travelClass"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                fullWidth
                label="Travel Class"
                required
                error={!!errors.travelClass}
                helperText={errors.travelClass?.message}
              >
                <MenuItem value="Economy">Economy</MenuItem>
                <MenuItem value="Business">Business</MenuItem>
                <MenuItem value="First">First</MenuItem>
              </TextField>
            )}
          />
        </Grid>
      </Grid>

      <Box mt={4}>
        <Button type="submit" variant="contained" color="primary">
          Next
        </Button>
      </Box>
    </form>
  );
};

export default MultiWayBooking;
