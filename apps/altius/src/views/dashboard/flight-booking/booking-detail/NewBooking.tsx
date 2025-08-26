import React, { useState } from 'react';
import {
  Box,
  Card,
  Stepper,
  Step,
  StepLabel,
  Button,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';

import { CustomerDetails, CustomerDetailsData } from './CustomerDetails';
import { BookingDetails, BookingDetailsData } from './BookingDetails';
import { PassengerDetails, Passenger } from './PassengerDetails';
import { ReviewSubmit } from './ReviewSubmit';
import { useNavigate } from 'react-router-dom';
import { OneWayBooking } from './OneWayBooking';
import { RoundTripBooking } from './RoundTripBooking';
import { MultiWayBooking } from './MultiWayBooking';
import { useBooking } from './BookingContext';
const steps = [
  'Customer Details',
  'Booking Details',
  'Passenger Details',
  'Review and Submit',
];

export const NewBooking: React.FC = () => {
  const [activeStep, setActiveStep] = React.useState<number>(0);
  const [customerDetails, setCustomerDetails] =
    React.useState<CustomerDetailsData>({
      travelType: '',
      name: '',
      email: '',
      phone: '',
      gender: '',
      nationality: '',
      age: 0,
    });
  const [bookingDetails, setBookingDetails] =
    React.useState<BookingDetailsData>({
      origin: '',
      destination: '',
      departureDate: '',
      noOfPassengers: '',
      languages: '',
      travelClass: '',
    });

  const [passengers, setPassengers] = React.useState<Passenger[]>([
    {
      name: '',
      guardian: '',
      type: '',
      gender: '',
      age: 0,
      seat: '',
      passport: '',
    },
  ]);
  const [success, setSuccess] = React.useState<boolean>(false);
  const [openCancelDialog, setOpenCancelDialog] =
    React.useState<boolean>(false);
  const navigate = useNavigate();
  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setSuccess(true);
      // navigate("/")
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };
  const [step, setStep] = useState(0);

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleDialogClose = () => {
    setSuccess(false);
    setActiveStep(0);
  };

  const handleCancel = () => setOpenCancelDialog(true);

  const handleConfirmCancel = () => {
    setCustomerDetails({
      travelType: 'Multi-City',
      name: '',
      email: '',
      phone: '',
      gender: '',
      nationality: '',
      age: 0,
    });
    setBookingDetails({
      origin: '',
      destination: '',
      departureDate: '',
      noOfPassengers: '',
      languages: '',
      travelClass: '',
    });
    setPassengers([
      {
        name: '',
        guardian: '',
        type: '',
        gender: '',
        age: 0,
        seat: '',
        passport: '',
      },
    ]);
    setActiveStep(0);
    setOpenCancelDialog(false);
  };

  const handleCloseCancelDialog = () => setOpenCancelDialog(false);
  const { currentBooking } = useBooking();
  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return <CustomerDetails onNext={() => setActiveStep(1)} />;
      case 1:
        if (currentBooking.customer?.travelType === 'One Way') {
          return <OneWayBooking onNext={() => setActiveStep(2)} />;
        } else if (currentBooking.customer?.travelType === 'Round Trip') {
          return <RoundTripBooking onNext={() => setActiveStep(2)} />;
        } else if (currentBooking.customer?.travelType === 'Multi-City') {
          return <MultiWayBooking onNext={() => setActiveStep(2)} />;
        }
        return <h1>you are rendering wrong</h1>;
      case 2:
        return <PassengerDetails onNext={() => setActiveStep(3)} />;
      case 3:
        return (
          <ReviewSubmit
            customer={customerDetails}
            booking={bookingDetails}
            passengers={passengers}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ bgcolor: '#BCC0C726', minHeight: 'calc(100vh - 64px)', p: 3 }}>
      <Card sx={{ display: 'flex', p: 3, borderRadius: 3, boxShadow: 3 }}>
        {/* /* Box for Multi Steps  */}
        {/* MUI Stepper is a component helps in creating a vertical Stepper layout on the steps we created. */}
        <Box
          sx={{
            width: 272,
            height: 646,
            mr: 4,
            p: 2,
            border: '1px solid #E0E0E0',
            borderRadius: 1,
          }}
        >
          <Stepper activeStep={activeStep} orientation="vertical">
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
        {/* /* Box for Customer Details  */}
        <Box sx={{ flex: 1 }}>{renderStepContent()}</Box>
      </Card>

      {/* Success Dialog */}
      <Dialog
        open={success}
        onClose={handleDialogClose}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: 'center' }}>
          <span
            role="img"
            aria-label="success"
            style={{ color: '#21ba45', fontSize: 32, display: 'block' }}
          >
            ✔️
          </span>
          Your flight is booked!
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ textAlign: 'center' }}>
            Check your trip under Previous Bookings.
            <br />
            Have a pleasant journey!
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Link
            component="button"
            underline="none"
            sx={{ color: '#1976d2', fontWeight: 500, cursor: 'pointer' }}
            onClick={handleDialogClose}
          >
            Go Back to Home
          </Link>
        </DialogActions>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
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
    </Box>
  );
};
