import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useQuery } from "react-query";

// Fetch countries API (cached)
const fetchCountries = async () => {
  const response = await axios.post("https://countriesnow.space/api/v0.1/countries");
  return response.data.data.map((c) => c.country);
};
const useCountries = () =>
  useQuery("countries", fetchCountries, { staleTime: 60 * 60 * 1000 });

// Passport regex example (adjust to real pattern)
const passportRegex = /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/;

// Yup schema with conditional validation logic
const schema = yup.object({
  customerDetails: yup.object({
    travelType: yup.string().required("Travel Type is required"),
    name: yup.string().max(100).required("Passenger Name is required"),
    email: yup.string().email().required("Email is required"),
    phone: yup
      .string()
      .matches(/^\d{8,10}$/, "Phone number must be 8 to 10 digits")
      .required("Phone Number is required"),
    gender: yup.string().oneOf(["Male", "Female", "Others"]).nullable(),
    age: yup.number().required().moreThan(18, "Age must be greater than 18"),
  }),
  bookingDetails: yup.object({
    origins: yup
      .array()
      .of(yup.object({ country: yup.string().required("Origin country required") }))
      .min(1),
    destinations: yup
      .array()
      .of(yup.object({ country: yup.string().required("Destination country required") }))
      .min(1),
    departureDates: yup
      .array()
      .of(yup.date().required().min(new Date(), "Departure date must be future")),
    returnDates: yup.array().when("customerDetails.travelType", {
      is: (val) => val === "Round Trip" || val === "Multi City",
      then: yup.array().of(yup.date().required().min(new Date(), "Return date must be future")),
      otherwise: yup.array().notRequired(),
    }),
    noOfPassengers: yup.number().min(1).max(10).required(),
    languageSpoken: yup.array().min(1).required("Select at least one language"),
    travelClass: yup.string().oneOf(["Economy", "Business"]).required(),
  }),
  passengers: yup.array().of(
    yup.object({
      name: yup.string().max(100).required("Passenger name required"),
      passengerType: yup.string().oneOf(["Child", "Adult"]).required(),
      age: yup.number().required(),
      guardianName: yup.string().max(100).when("age", {
        is: (age) => age < 18,
        then: yup.string().required("Guardian name required for minors"),
        otherwise: yup.string().notRequired(),
      }),
      gender: yup.string().oneOf(["Male", "Female", "Others"]).nullable(),
      seatPreference: yup
        .string()
        .oneOf(["Window Seat", "Middle Row", "Starting Row"])
        .nullable(),
      passportNumber: yup
        .string()
        .matches(passportRegex, "Invalid passport number format")
        .required("Passport number required"),
    })
  ).min(1),
}).required();

export default function MultiStepTravelBookingForm() {
  const { data: countries = [], isLoading } = useCountries();

  const [step, setStep] = React.useState(1);

  const {
    register,
    control,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      customerDetails: {
        travelType: "",
        name: "",
        email: "",
        phone: "",
        gender: "",
        age: "",
      },
      bookingDetails: {
        origins: [{ country: "" }],
        destinations: [{ country: "" }],
        departureDates: [""],
        returnDates: [""],
        noOfPassengers: 1,
        languageSpoken: [],
        travelClass: "Economy",
      },
      passengers: [
        {
          name: "",
          passengerType: "Adult",
          age: "",
          guardianName: "",
          gender: "",
          seatPreference: "",
          passportNumber: "",
        },
      ],
    },
  });

  const { fields: originFields, append: originAppend, remove: originRemove } = useFieldArray({
    control,
    name: "bookingDetails.origins",
  });
  const { fields: destinationFields, append: destAppend, remove: destRemove } = useFieldArray({
    control,
    name: "bookingDetails.destinations",
  });
  const { fields: departureDateFields, append: depAppend, remove: depRemove } = useFieldArray({
    control,
    name: "bookingDetails.departureDates",
  });
  const { fields: returnDateFields, append: retAppend, remove: retRemove } = useFieldArray({
    control,
    name: "bookingDetails.returnDates",
  });
  const { fields: passengerFields, append: passAppend, remove: passRemove } = useFieldArray({
    control,
    name: "passengers",
  });
  const travelType = watch("customerDetails.travelType");
  const origins = watch("bookingDetails.origins");
  const destinations = watch("bookingDetails.destinations");
  const passengers = watch("passengers");

  const languagesOptions = ["English", "Hindi", "Chinese", "Russian", "German"];
  const cisCountries = ["Russia", "Belarus", "Kazakhstan"];
  const euCountries = ["Germany", "France", "Italy"];

  const allSelectedCountries = [...origins, ...destinations].map((o) => o.country);
  let mandatoryLanguages = ["English"];
  if (allSelectedCountries.some((c) => cisCountries.includes(c))) {
    mandatoryLanguages = ["Russian"];
  } else if (allSelectedCountries.some((c) => euCountries.includes(c))) {
    mandatoryLanguages = ["German"];
  }

  // Step control functions
  const nextStep = async () => {
    // Validate current step before next
    if (step === 1) {
      const valid = await trigger("customerDetails");
      if (valid) setStep(2);
    } else if (step === 2) {
      const valid = await trigger(["bookingDetails", "passengers"]);
      if (valid) setStep(3);
    }
  };
  const prevStep = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const onSubmit = (data) => {
    alert("Submitted Data:\n" + JSON.stringify(data, null, 2));
  };

  if (isLoading) return <div>Loading countries...</div>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 900, margin: "auto" }}>
      <h1>Travel Booking Multi-Step Form</h1>

      {step === 1 && (
        <>
          <h2>Customer Details</h2>
          <div>
            <label>Travel Type *</label>
            <div>
              {["One Way", "Round Trip", "Multi City"].map((t) => (
                <label key={t}>
                  <input {...register("customerDetails.travelType")} type="radio" value={t} /> {t}
                </label>
              ))}
            </div>
            <p style={{ color: "red" }}>{errors.customerDetails?.travelType?.message}</p>
          </div>

          <div>
            <label>Name *</label>
            <input {...register("customerDetails.name")} maxLength={100} />
            <p style={{ color: "red" }}>{errors.customerDetails?.name?.message}</p>
          </div>

          <div>
            <label>Email *</label>
            <input {...register("customerDetails.email")} />
            <p style={{ color: "red" }}>{errors.customerDetails?.email?.message}</p>
          </div>

          <div>
            <label>Phone Number *</label>
            <input {...register("customerDetails.phone")} />
            <p style={{ color: "red" }}>{errors.customerDetails?.phone?.message}</p>
          </div>

          <div>
            <label>Gender</label>
            <select {...register("customerDetails.gender")}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label>Age *</label>
            <input type="number" {...register("customerDetails.age")} min={19} />
            <p style={{ color: "red" }}>{errors.customerDetails?.age?.message}</p>
          </div>

          <button type="button" onClick={nextStep}>
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Booking Details</h2>

          <h3>Origin(s) *</h3>
          {originFields.map((field, index) => (
            <div key={field.id}>
              <select {...register(`bookingDetails.origins.${index}.country`)}>
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {originFields.length > 1 && (
                <button type="button" onClick={() => originRemove(index)}>
                  Remove
                </button>
              )}
              <p style={{ color: "red" }}>
                {errors.bookingDetails?.origins?.[index]?.country?.message}
              </p>
            </div>
          ))}
          <button type="button" onClick={() => originAppend({ country: "" })}>
            Add Origin
          </button>

          <h3>Destination(s) *</h3>
          {destinationFields.map((field, index) => (
            <div key={field.id}>
              <select {...register(`bookingDetails.destinations.${index}.country`)}>
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {destinationFields.length > 1 && (
                <button type="button" onClick={() => destRemove(index)}>
                  Remove
                </button>
              )}
              <p style={{ color: "red" }}>
                {errors.bookingDetails?.destinations?.[index]?.country?.message}
              </p>
            </div>
          ))}
          <button type="button" onClick={() => destAppend({ country: "" })}>
            Add Destination
          </button>

          <h3>Departure Date(s) *</h3>
          {departureDateFields.map((field, index) => (
            <div key={field.id}>
              <input type="date" {...register(`bookingDetails.departureDates.${index}`)} />
              {departureDateFields.length > 1 && (
                <button type="button" onClick={() => depRemove(index)}>
                  Remove
                </button>
              )}
              <p style={{ color: "red" }}>{errors.bookingDetails?.departureDates?.[index]?.message}</p>
            </div>
          ))}
          <button type="button" onClick={() => depAppend("")}>
            Add Departure Date
          </button>

          {(travelType === "Round Trip" || travelType === "Multi City") && (
            <>
              <h3>Return Date(s) *</h3>
              {returnDateFields.map((field, index) => (
                <div key={field.id}>
                  <input type="date" {...register(`bookingDetails.returnDates.${index}`)} />
                  {returnDateFields.length > 1 && (
                    <button type="button" onClick={() => retRemove(index)}>
                      Remove
                    </button>
                  )}
                  <p style={{ color: "red" }}>{errors.bookingDetails?.returnDates?.[index]?.message}</p>
                </div>
              ))}
              <button type="button" onClick={() => retAppend("")}>
                Add Return Date
              </button>
            </>
          )}

          <div>
            <label>No. of Passengers *</label>
            <select {...register("bookingDetails.noOfPassengers")}>
              {[...Array(10).keys()].map((i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.bookingDetails?.noOfPassengers?.message}</p>
          </div>

          <div>
            <label>Language Spoken *</label>
            <select {...register("bookingDetails.languageSpoken")} multiple size={5}>
              {languagesOptions.map((lang) => (
                <option key={lang} value={lang}>
                  {lang} {mandatoryLanguages.includes(lang) ? "(Mandatory)" : ""}
                </option>
              ))}
            </select>
            <p style={{ color: "red" }}>{errors.bookingDetails?.languageSpoken?.message}</p>
          </div>

          <div>
            <label>Travel Class *</label>
            <select {...register("bookingDetails.travelClass")}>
              <option value="Economy">Economy</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <h2>Passenger Details</h2>
          {passengerFields.map((field, index) => {
            const passengerAge = watch(`passengers.${index}.age`);

            return (
              <div key={field.id} style={{ border: "1px solid gray", marginBottom: 20, padding: 10 }}>
                <h4>Passenger {index + 1}</h4>
                <div>
                  <label>Name *</label>
                  <input {...register(`passengers.${index}.name`)} maxLength={100} />
                  <p style={{ color: "red" }}>{errors.passengers?.[index]?.name?.message}</p>
                </div>
                <div>
                  <label>Passenger Type *</label>
                  <select {...register(`passengers.${index}.passengerType`)}>
                    <option value="Adult">Adult</option>
                    <option value="Child">Child</option>
                  </select>
                  <p style={{ color: "red" }}>{errors.passengers?.[index]?.passengerType?.message}</p>
                </div>
                <div>
                  <label>Age *</label>
                  <input type="number" {...register(`passengers.${index}.age`)} />
                  <p style={{ color: "red" }}>{errors.passengers?.[index]?.age?.message}</p>
                </div>

                {passengerAge < 18 && (
                  <div>
                    <label>Guardian Name *</label>
                    <input {...register(`passengers.${index}.guardianName`)} maxLength={100} />
                    <p style={{ color: "red" }}>{errors.passengers?.[index]?.guardianName?.message}</p>
                  </div>
                )}

                <div>
                  <label>Gender</label>
                  <select {...register(`passengers.${index}.gender`)}>
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                <div>
                  <label>Seat Preference</label>
                  <select {...register(`passengers.${index}.seatPreference`)}>
                    <option value="">Select</option>
                    <option value="Window Seat">Window Seat</option>
                    <option value="Middle Row">Middle Row</option>
                    <option value="Starting Row">Starting Row</option>
                  </select>
                </div>

                <div>
                  <label>Passport Number *</label>
                  <input {...register(`passengers.${index}.passportNumber`)} />
                  <p style={{ color: "red" }}>{errors.passengers?.[index]?.passportNumber?.message}</p>
                </div>

                {passengerFields.length > 1 && (
                  <button type="button" onClick={() => passRemove(index)}>
                    Remove Passenger
                  </button>
                )}
              </div>
            );
          })}
          <button
            type="button"
            onClick={() =>
              passAppend({
                name: "",
                passengerType: "Adult",
                age: "",
                guardianName: "",
                gender: "",
                seatPreference: "",
                passportNumber: "",
              })
            }
          >
            Add Passenger
          </button>

          <div style={{ marginTop: 20 }}>
            <button type="button" onClick={prevStep}>
              Back
            </button>{" "}
            <button type="button" onClick={nextStep}>
              Next
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2>Review & Submit</h2>
          <pre>{JSON.stringify(watch(), null, 2)}</pre>
          <button type="button" onClick={prevStep}>
            Back
          </button>{" "}
          <button type="submit">Submit</button>
        </>
      )}
    </form>
  );
}
