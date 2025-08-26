import { createContext, useContext, useState } from "react";
import { CustomerDetailsData } from "./CustomerDetails";

interface Passenger {
  name: string;
  age: number;
  gender: string;
}

type TravelType = "One Way" | "Round Trip" | "Multi-City";

interface BaseBookingDetails {
  origin: string;
  destination: string;
  departureDate: string;
  noOfPassengers: number;
  travelClass: string;
  travelType: TravelType;
}

export interface OneWayBookingDetailsData extends BaseBookingDetails {
  travelType: "One Way";
}

export interface RoundTripBookingDetailsData extends BaseBookingDetails {
  travelType: "Round Trip";
  returnDate: string;
}

export interface MultiCityBookingDetailsData {
  travelType: "Multi-City";
  segments: {
    origin: string;
    destination: string;
    departureDate: string;
  }[];
  noOfPassengers: number;
  travelClass: string;
}

type BookingDetails =
  | OneWayBookingDetailsData
  | RoundTripBookingDetailsData
  | MultiCityBookingDetailsData;

interface Booking {
  customer: CustomerDetailsData;
  booking: BookingDetails;
  passengers: Passenger[];
  createdAt: string;
}

interface BookingContextType {
  currentBooking: Partial<Booking>;
  setCurrentBooking: (data: Partial<Booking>) => void;
  previousBookings: Booking[];
  addBooking: (booking: Booking) => void;
}

const BookingContext = createContext<BookingContextType | null>(null);

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentBooking, setCurrentBookingState] = useState<Partial<Booking>>({});
  const [previousBookings, setPreviousBookings] = useState<Booking[]>([]);

  const setCurrentBooking = (data: Partial<Booking>) => {
    setCurrentBookingState((prev) => ({ ...prev, ...data }));
  };

  const addBooking = (booking: Booking) => {
    setPreviousBookings((prev) => [...prev, booking]);
    // setCurrentBookingState({});
  };

  return (
    <BookingContext.Provider
      value={{ currentBooking, setCurrentBooking, previousBookings, addBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext)!;
