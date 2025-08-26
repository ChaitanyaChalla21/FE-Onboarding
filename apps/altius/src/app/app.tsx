// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import NxWelcome from './nx-welcome';
import { Route, Routes, Link } from 'react-router-dom';
// import { AppBar2 } from '../views/components/Header/appbar2';
import { Common } from '../views/common';
import { Homepage } from '../views/dashboard/flight-booking/booking-list/homepage';
import { BookingResultsPage } from '../views/dashboard/flight-booking/booking-list/BookingResultsPage';
import { NewBooking } from '../views/dashboard/flight-booking/booking-detail/NewBooking';
import {
  OneWayBooking,
  OneWayBookingDetailsData,
} from '../views/dashboard/flight-booking/booking-detail/OneWayBooking';
import {RoundTripBooking} from '../views/dashboard/flight-booking/booking-detail/RoundTripBooking';
import { MultiWayBooking } from '../views/dashboard/flight-booking/booking-detail/MultiWayBooking';
import { useState } from 'react';
import {
  BookingDetails,
  BookingDetailsData,
} from '../views/dashboard/flight-booking/booking-detail/BookingDetails';
import { BookingProvider } from '../views/dashboard/flight-booking/booking-detail/BookingContext';
import { MultiStepTravelBookingForm } from '../views/dashboard/flight-booking/booking-detail/MultiStepTravelBookingForm';
export function App() {
  const [step, setStep] = useState(0);
  return (
    // <BookingProvider>
    //   <Routes>
    //     <Route path="/" element={<Common />}>
    //       <Route index element={<Homepage />} />
    //       {/* <Route path="/two" element={<AppBar2 />}/> */}
    //       <Route
    //         path="/flight-booking-results"
    //         element={<BookingResultsPage />}
    //       />
    //       <Route path="/new-booking" element={<NewBooking />} />
    //       <Route path="/one-way" element={<OneWayBooking onNext={() => setStep(2)}/>} />
    //       <Route path="/round-trip" element={<RoundTripBooking onNext={() => setStep(2)}/>} />
    //       <Route path="/multi-way-trip" element={<MultiWayBooking onNext={() => setStep(2)}/>} />
    //     </Route>
    //   </Routes>
    // </BookingProvider>

    <MultiStepTravelBookingForm />
  );
}

export default App;
