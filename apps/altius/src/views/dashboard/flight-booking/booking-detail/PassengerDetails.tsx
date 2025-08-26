import React from 'react';
import {
  Typography,
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useBooking } from './BookingContext';

export interface Passenger {
  name: string;
  guardian: string;
  type: string;
  gender: string;
  age: number;
  seat: string;
  passport: string;
}

interface PassengerFormValues {
  passengers: Passenger[];
}

// ✅ Validation schema
const schema = yup.object({
  passengers: yup.array().of(
    yup.object({
      name: yup.string().required('Name is required'),
      guardian: yup.string().nullable(),
      type: yup.string().required('Passenger type is required'),
      gender: yup.string().required('Gender is required'),
      age: yup
        .number()
        .typeError('Age must be a number')
        .required('Age is required')
        .positive()
        .integer(),
      seat: yup.string().required('Seat preference is required'),
      passport: yup.string().required('Passport number is required'),
    })
  ),
});

export const PassengerDetails: React.FC<{ onNext: () => void }> = ({
  onNext,
}) => {
  const { setCurrentBooking, currentBooking } = useBooking();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PassengerFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      passengers: currentBooking.passengers || [
        {
          name: '',
          guardian: '',
          type: '',
          gender: '',
          age: 0,
          seat: '',
          passport: '',
        },
      ],
    },
  });

  const { fields, append } = useFieldArray({
    control,
    name: 'passengers',
  });

  const onSubmit = (data: PassengerFormValues) => {
    setCurrentBooking({ passengers: data.passengers });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Passenger Details
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 2 }}>
        Enter details for each traveler to make sure everything's ready for
        check-in.
      </Typography>

      {fields.map((field, idx) => (
        <Box key={field.id} sx={{ mb: 3 }}>
          <Typography fontWeight={500} sx={{ mb: 1 }}>
            Passenger {idx + 1}
          </Typography>

          <Grid container spacing={4}>
            {/* Name */}
            <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.name`}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Name"
                    error={!!errors.passengers?.[idx]?.name}
                    helperText={errors.passengers?.[idx]?.name?.message}
                  />
                )}
              />
            </Grid>

            {/* Guardian */}
            <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.guardian`}
                control={control}
                render={({ field }) => (
                  <TextField {...field} fullWidth label="Guardian Name" />
                )}
              />
            </Grid>

            {/* Passenger Type */}
            <Grid item xs={12} sm={2} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.type`}
                control={control}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    error={!!errors.passengers?.[idx]?.type}
                  >
                    <InputLabel>Passenger Type</InputLabel>
                    <Select {...field} label="Passenger Type">
                      <MenuItem value="Adult">Adult</MenuItem>
                      <MenuItem value="Child">Child</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Gender */}
            <Grid item xs={12} sm={2} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.gender`}
                control={control}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    error={!!errors.passengers?.[idx]?.gender}
                  >
                    <InputLabel>Gender</InputLabel>
                    <Select {...field} label="Gender">
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Age */}
            <Grid item xs={12} sm={2} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.age`}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Age"
                    type="number"
                    error={!!errors.passengers?.[idx]?.age}
                    helperText={errors.passengers?.[idx]?.age?.message}
                  />
                )}
              />
            </Grid>

            {/* Seat */}
            <Grid item xs={12} sm={2} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.seat`}
                control={control}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    error={!!errors.passengers?.[idx]?.seat}
                  >
                    <InputLabel>Seat Preference</InputLabel>
                    <Select {...field} label="Seat Preference">
                      <MenuItem value="Window Seat">Window Seat</MenuItem>
                      <MenuItem value="Aisle Seat">Aisle Seat</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Passport */}
            <Grid item xs={12} sm={3} sx={{ width: 272, height: 48 }}>
              <Controller
                name={`passengers.${idx}.passport`}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Passport Number"
                    error={!!errors.passengers?.[idx]?.passport}
                    helperText={errors.passengers?.[idx]?.passport?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
      ))}

      <Button
        sx={{ textTransform: 'none', color: '#1976d2', mb: 2 }}
        onClick={() =>
          append({
            name: '',
            guardian: '',
            type: '',
            gender: '',
            age: 0,
            seat: '',
            passport: '',
          })
        }
      >
        + Add Passenger
      </Button>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 3, // margin-top to separate from form fields dynamically
          width: '100%', // full width of form container (or constrain as needed)
          maxWidth: 900,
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
