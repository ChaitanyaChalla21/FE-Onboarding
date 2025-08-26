import React from 'react';
import {
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useBooking } from './BookingContext';
import { Navigate, useNavigate } from 'react-router-dom';

export interface CustomerDetailsData {
  travelType: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  nationality: string;
  age: number;
}

// Validation schema
const schema = yup.object({
  travelType: yup.string().required('Please select travel type'),
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Enter valid 10 digit phone')
    .required('Phone is required'),
  gender: yup.string().required('Gender is required'),
  nationality: yup.string().required('Nationality is required'),
  age: yup
    .number()
    .typeError('Age must be a number')
    .min(1, 'Enter valid age')
    .required('Age is required'),
});

export const CustomerDetails: React.FC<{ onNext: () => void }> = ({
  onNext,
}) => {
  const {
    setCurrentBooking,
    currentBooking,
    // setCustomerDetails,
    // setBookingDetails,
    // setPassengers,
    // setActiveStep,
  } = useBooking();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerDetailsData>({
    resolver: yupResolver(schema),
    defaultValues: currentBooking.customer || {
      travelType: 'One Way',
      name: '',
      email: '',
      phone: '',
      gender: '',
      nationality: '',
      age: 1,
    },
  });
  const navigate = useNavigate();
  const [openCancelDialog, setOpenCancelDialog] = React.useState(false);

  const handleOpenCancelDialog = () => setOpenCancelDialog(true);
  const handleCloseCancelDialog = () => setOpenCancelDialog(false);

  const handleConfirmCancel = () => {
    // setCustomerDetails({
    //   travelType: 'Multi-City',
    //   name: '',
    //   email: '',
    //   phone: '',
    //   gender: '',
    //   nationality: '',
    //   age: 1, // age is a number, so reset accordingly
    // });
    // setBookingDetails({
    //   origin: '',
    //   destination: '',
    //   departureDate: '',
    //   noOfPassengers: '',
    //   languages: '',
    //   travelClass: '',
    // });
    // setPassengers([
    //   {
    //     name: '',
    //     guardian: '',
    //     type: '',
    //     gender: '',
    //     age: '',
    //     seat: '',
    //     passport: '',
    //   },
    // ]);
    // setActiveStep(0);
    setOpenCancelDialog(false);
    navigate("/")
  };

  const onSubmit = (data: CustomerDetailsData) => {
    setCurrentBooking({ customer: data });
    onNext();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Customer Details
        </Typography>
        <Typography color="textSecondary" sx={{ mb: 2 }}>
          Tell us a bit about yourself so we can keep you updated on your trip
        </Typography>
        {/* Travel Type */}
        <Typography fontWeight={500} sx={{ mt: 1 }}>
          Travel Type
        </Typography>
        <Controller
          name="travelType"
          control={control}
          render={({ field }) => (
            <RadioGroup row {...field}>
              <FormControlLabel
                value="One Way"
                control={<Radio />}
                label="One Way"
              />
              <FormControlLabel
                value="Round Trip"
                control={<Radio />}
                label="Round Trip"
              />
              <FormControlLabel
                value="Multi-City"
                control={<Radio />}
                label="Multi-City"
              />
            </RadioGroup>
          )}
        />
        <p style={{ color: 'red' }}>{errors.travelType?.message}</p>
        <Grid container rowSpacing={4} columnSpacing={4}>
          {/* Name */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Name"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              )}
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Email"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
          </Grid>

          {/* Phone */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Phone Number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">+91</InputAdornment>
                    ),
                  }}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              )}
            />
          </Grid>

          {/* Gender */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Gender</InputLabel>
                  <Select {...field} label="Gender" error={!!errors.gender}>
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              )}
            />
            <p style={{ color: 'red' }}>{errors.gender?.message}</p>
          </Grid>

          {/* Nationality */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="nationality"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Nationality</InputLabel>
                  <Select
                    {...field}
                    label="Nationality"
                    error={!!errors.nationality}
                  >
                    <MenuItem value="Indian">Indian</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              )}
            />
            <p style={{ color: 'red' }}>{errors.nationality?.message}</p>
          </Grid>

          {/* Age */}
          <Grid item xs={12} sm={4} sx={{ width: 272, height: 48 }}>
            <Controller
              name="age"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Age"
                  error={!!errors.age}
                  helperText={errors.age?.message}
                />
              )}
            />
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
            onClick={handleOpenCancelDialog}
            type="button"
          >
            Cancel
          </Button>

          <Box sx={{ display: 'flex', gap: '10px' }}>
            {/* <Button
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
            </Button> */}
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

      <Dialog
        open={openCancelDialog}
        onClose={handleCloseCancelDialog}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: 'center' }}>
          <span
            role="img"
            aria-label="cancel"
            style={{ color: '#e53935', fontSize: 32, display: 'block' }}
          >
            ⚠️
          </span>
          Cancel Booking?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ textAlign: 'center' }}>
            Are you sure you want to cancel your booking process?
            <br />
            Your entered details will not be saved.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', mb: 2 }}>
          <Button
            variant="contained"
            sx={{ bgcolor: '#e53935', color: '#fff', fontWeight: 600 }}
            onClick={handleConfirmCancel}
          >
            Yes, Cancel
          </Button>
          <Button
            variant="contained"
            sx={{ bgcolor: '#233eae', color: '#fff', fontWeight: 600 }}
            onClick={handleCloseCancelDialog}
          >
            Continue Booking
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
