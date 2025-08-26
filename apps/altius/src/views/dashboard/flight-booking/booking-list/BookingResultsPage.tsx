import React, { useState } from "react";
import { Typography, Box, IconButton } from "@mui/material";
import {
  DataGrid,
  GridColDef,
  GridPagination,
  GridPaginationModel,
} from "@mui/x-data-grid";
import { useBooking } from "../booking-detail/BookingContext";
import { useNavigate } from "react-router-dom";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";

// Custom Pagination Component (like screenshot: "Show 10  |  1–10 of 129")
function CustomPagination(props: any) {
  const { page, pageSize, rowCount, apiRef } = props;
  const totalPages = Math.ceil(rowCount / pageSize);

  const handlePrev = () => {
    if (page > 0) {
      apiRef.current.setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages - 1) {
      apiRef.current.setPage(page + 1);
    }
  };

  const start = page * pageSize + 1;
  const end = Math.min((page + 1) * pageSize, rowCount);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        p: 1,
      }}
    >
      {/* Rows per page dropdown */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography sx={{ fontWeight: 500 }}>Show</Typography>
        <select
          value={pageSize}
          onChange={(e) => apiRef.current.setPageSize(Number(e.target.value))}
          style={{
            padding: "4px 8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          {[10, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </Box>

      {/* Pagination info */}
      <Typography sx={{ fontWeight: 500 }}>
        {start}-{end} of {rowCount}
      </Typography>

      {/* Arrows */}
      <Box>
        <IconButton onClick={handlePrev} disabled={page === 0}>
          <KeyboardArrowLeftRoundedIcon />
        </IconButton>
        <IconButton onClick={handleNext} disabled={page >= totalPages - 1}>
          <KeyboardArrowRightRoundedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export const BookingResultsPage: React.FC = () => {
  const { previousBookings } = useBooking();
  const navigate = useNavigate();

  const tableData = previousBookings.map((b, idx) => {
    const booking = b.booking;

    // Trip
    let tripDisplay = "";
    if (booking.travelType === "Multi-City") {
      tripDisplay = booking.segments
        .map((s) => `${s.origin} → ${s.destination}`)
        .join(", ");
    } else {
      tripDisplay = `${booking.origin} → ${booking.destination}`;
    }

    // Dates
    let dateDisplay = "";
    if (booking.travelType === "Round Trip") {
      dateDisplay = `${new Date(
        booking.departureDate
      ).toDateString()} → ${new Date(booking.returnDate).toDateString()}`;
    } else if (booking.travelType === "Multi-City") {
      dateDisplay = booking.segments
        .map((s) => new Date(s.departureDate).toDateString())
        .join(", ");
    } else {
      dateDisplay = new Date(booking.departureDate).toDateString();
    }

    return {
      id: idx,
      customerName: b.customer?.name,
      trip: tripDisplay,
      travelDates: dateDisplay,
      passengers: booking.noOfPassengers,
      travelClass: booking.travelClass,
    };
  });

  const columns: GridColDef[] = [
    { field: "customerName", headerName: "Customer Name", flex: 1, minWidth: 180 },
    { field: "trip", headerName: "Origin → Destination", flex: 1.2, minWidth: 220 },
    { field: "travelDates", headerName: "Departure Date", flex: 1, minWidth: 180 },
    { field: "passengers", headerName: "No. of Passengers", flex: 0.8, minWidth: 150 },
    { field: "travelClass", headerName: "Travel Class", flex: 1, minWidth: 150 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.8,
      sortable: false,
      renderCell: (params) => (
        <Typography
          color="primary"
          sx={{ cursor: "pointer", fontWeight: 600 }}
          onClick={() => navigate(`/booking/${params.row.id}`)}
        >
          View →
        </Typography>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h6" gutterBottom>
        Previous Bookings
      </Typography>

      <DataGrid
        autoHeight
        rows={tableData}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50, 100]}
        pagination
        slots={{ footer: CustomPagination }}
        sx={{
          border: "1px solid #F3F4FA",
          ".MuiDataGrid-cell": {
            minHeight: "50px !important",
            alignItems: "center !important",
            display: "flex !important",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 600,
            fontSize: 12,
            color: "#1A1C1F",
          },
          ".MuiDataGrid-columnHeaders": {
            bgcolor: "#F3F4FA",
            minHeight: "60px !important",
          },
          "& .MuiDataGrid-iconSeparator": { display: "none" },
        }}
      />
    </div>
  );
};

export default BookingResultsPage;
