import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
  Box,
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';

interface ConfirmationDialogProps {
  open: boolean;
  type: 'success' | 'cancel';
  title: string;
  message?: string;
  onConfirm?: () => void;
  onClose: () => void;
}

export default function ConfirmationDialog({
  open,
  type,
  title,
  message,
  onConfirm,
  onClose,
}: ConfirmationDialogProps) {
  const isSuccess = type === 'success';

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        <Box display="flex" justifyContent="center">
          {isSuccess ? (
            <CheckCircle sx={{ fontSize: 40, color: 'green' }} />
          ) : (
            <Cancel sx={{ fontSize: 40, color: 'red' }} />
          )}
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box textAlign="center" px={2}>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          {message && (
            <Typography variant="body2" color="textSecondary" gutterBottom>
              {message}
            </Typography>
          )}

          {isSuccess ? (
            <Button variant="text" onClick={onClose} sx={{ mt: 2 }}>
              Go Back to Home
            </Button>
          ) : (
            <Box display="flex" justifyContent="center" gap={2} mt={2}>
              <Button
                variant="outlined"
                color="error"
                onClick={() => {
                  if (onConfirm) {
                    onConfirm(); 
                  }
                }}
              >
                Yes, Cancel
              </Button>
              <Button variant="contained" color="primary" onClick={onClose}>
                Continue Booking
              </Button>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
