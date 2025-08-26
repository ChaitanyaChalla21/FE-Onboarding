import React, { useState } from 'react';
import { Button, Typography, Box, Divider, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useBooking } from './BookingContext';
import ConfirmationDialog from './dialogbox';

const Field: React.FC<{ label: string; value?: React.ReactNode }> = ({
  label,
  value,
}) => (
  <Box>
    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{label}</Typography>
    <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
      {value ?? ''}
    </Typography>
  </Box>
);

export const ReviewSubmit: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { currentBooking, addBooking } = useBooking();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  // 1. add dialogConfig state
  const [dialogConfig, setDialogConfig] = useState<{
    type: 'success' | 'error';
    title: string;
    message: string;
    onClose?: () => void;
  }>({
    type: 'success',
    title: '',
    message: '',
  });

  const handleSubmit = () => {
    if (
      !currentBooking.customer ||
      !currentBooking.booking ||
      !currentBooking.passengers
    ) {
      // ❌ show an error dialog (instead of alert)
      setDialogConfig({
        type: 'error',
        title: 'Booking Incomplete ❌',
        message: 'Please fill all details before submitting.',
      });
      setOpen(true);
      return;
    }

    addBooking({
      customer: currentBooking.customer,
      booking: currentBooking.booking,
      passengers: currentBooking.passengers,
      createdAt: new Date().toISOString(),
    });

    // ✅ show success dialog (instead of alert)
    setDialogConfig({
      type: 'success',
      title: 'Your flight is booked!',
      message:
        'Check your trip under "Previous Bookings". Have a pleasant journey!',
      onClose: () => navigate('/'), // navigate after closing
    });
    setOpen(true);
  };

  return (
    <Box>
      <Typography variant="h6" fontWeight={600}>
        Review
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 2 }}>
        Double-check your selections and confirm your booking.
      </Typography>

      {/* ---- Customer Details ---- */}
      <Typography variant="subtitle1" fontWeight={600} mb={1}>
        Customer Details
      </Typography>

      {/* Row 1 */}
      <Grid container spacing={4} mb={2}>
        <Grid item xs={12} sm={4}>
          <Field
            label="Travel Type"
            value={currentBooking.booking?.travelType}
          />
        </Grid>
      </Grid>

      {/* Row 2 + Row 3 in one container */}
      <Grid container spacing={4} mb={1}>
        {/* Row 2 */}
        <Grid item xs={12} sm={4} sx={{ width: 200 }}>
          <Field label="Name" value={currentBooking.customer?.name} />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 200 }}>
          <Field label="Email" value={currentBooking.customer?.email} />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 400 }}>
          <Field label="Phone Number" value={currentBooking.customer?.phone} />
        </Grid>

        {/* Row 3 */}
        <Grid item xs={12} sm={4} sx={{ width: 200 }}>
          <Field label="Gender" value={currentBooking.customer?.gender} />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 200 }}>
          <Field
            label="Nationality"
            value={currentBooking.customer?.nationality}
          />
        </Grid>
        <Grid item xs={12} sm={4} sx={{ width: 200 }}>
          <Field label="Age" value={currentBooking.customer?.age} />
        </Grid>
      </Grid>

      <Divider sx={{ my: 2, borderColor: '#BCC0C7' }} />

      {/* ---- Booking Details ---- */}
      <Typography variant="subtitle1" fontWeight={600} mb={1}>
        Booking Details
      </Typography>
      <Grid container spacing={2} mb={1}>
        <Grid item xs={6} sm={3} sx={{ width: 200 }}>
          <Field label="Origin" value={currentBooking.booking?.origin} />
        </Grid>
        <Grid item xs={6} sm={3} sx={{ width: 200 }}>
          <Field
            label="Destination"
            value={currentBooking.booking?.destination}
          />
        </Grid>
        <Grid item xs={6} sm={3} sx={{ width: 200 }}>
          <Field
            label="Departure Date"
            value={currentBooking.booking?.departureDate}
          />
        </Grid>
        <Grid item xs={6} sm={3} sx={{ width: 400 }}>
          <Field
            label="No. of Passengers"
            value={currentBooking.booking?.noOfPassengers}
          />
        </Grid>
        <Grid item xs={6} sm={3} sx={{ width: 200 }}>
          <Field
            label="Travel Class"
            value={currentBooking.booking?.travelClass}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 2, borderColor: '#BCC0C7' }} />

      {/* ---- Passenger Details ---- */}
      <Grid>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Passenger Details
        </Typography>
      </Grid>

      {currentBooking.passengers?.map((p, idx) => (
        <Grid container spacing={2} key={idx} mb={1}>
          <Grid item xs={6} sm={2} sx={{ width: 200 }}>
            <Field label={`Passenger ${idx + 1}`} value="" />
          </Grid>
          <Grid item xs={6} sm={2} sx={{ width: 200 }}>
            <Field label="Name" value={p.name} />
          </Grid>
          <Grid item xs={6} sm={2} sx={{ width: 200 }}>
            <Field label="Passenger Type" value={p.type} />
          </Grid>
          <Grid item xs={6} sm={1} sx={{ width: 200 }}>
            <Field label="Age" value={p.age} />
          </Grid>
          <Grid item xs={6} sm={1} sx={{ width: 200 }}>
            <Field label="Gender" value={p.gender} />
          </Grid>
          <Grid item xs={6} sm={2} sx={{ width: 200 }}>
            <Field label="Seat Preference" value={p.seat} />
          </Grid>
          <Grid item xs={6} sm={2} sx={{ width: 200 }}>
            <Field label="Passport Number" value={p.passport} />
          </Grid>
        </Grid>
      ))}

      {/* ---- Action Buttons ---- */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button
          sx={{
            color: '#212D98',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            padding: '13px 40px',
            minWidth: '145px',
            height: '50px',
            borderRadius: '4px',
          }}
          onClick={() => navigate('/')}
        >
          Cancel
        </Button>
        <Box sx={{ display: 'flex', gap: '10px' }}>
          <Button
            sx={{
              color: '#212D98',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              padding: '13px 40px',
              minWidth: '145px',
              height: '50px',
              borderRadius: '4px',
            }}
            onClick={() => {
              setDialogConfig({
                type: 'cancel',
                title: 'Are you sure you want to cancel?',
                message: 'Your booking progress will be lost.',
                onConfirm: () => navigate('/'),
              });
              setOpen(true);
            }}
          >
            Cancel
          </Button>
          <>
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#212D98',
                padding: '13px 32px',
                minWidth: '164px',
                height: '50px',
                borderRadius: '4px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
              }}
              onClick={handleSubmit}
            >
              Submit
            </Button>
            <ConfirmationDialog
              open={open}
              type={dialogConfig.type as 'success' | 'cancel'}
              title={dialogConfig.title}
              message={dialogConfig.message}
              onConfirm={dialogConfig.onConfirm} // 👈 this is needed for "Yes, Cancel"
              onClose={() => {
                setOpen(false);
                if (dialogConfig.onClose) {
                  dialogConfig.onClose(); // 👈 used for "success" dialog navigation
                }
              }}
            />
          </>
        </Box>
      </Box>
    </Box>
  );
};
