import { Box, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import { MainBox, MainPaper } from '../../../../styles/commonStyles';
export const Homepage = () => {
  const navigate = useNavigate();

  // Function to handle button click and navigate
  const handleNavigate = () => {
    navigate('/new-booking');
  };

  const handleNavigate2 = () => {
    navigate('/flight-booking-results');
  };

  return (
    <Box
      sx={MainBox.box}
    >
      <Paper
        sx={MainPaper.Paper}
      >
        <Box
        onClick={handleNavigate2}
          sx={{
            position: 'absolute',
            top: 16,
            right: 20, 
            display: 'flex',
            alignItems: 'center',
            width: 'fit-content',
            height: 24,
            gap: '6px',
            cursor: 'pointer', 
          }}
        >
          <Box
            sx={{
              width: '24px',
              height: '24px',
              // backgroundColor: '#212D98',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
            }}
          >
            <HistoryIcon sx={{ color: '#212D98', width: 20, height: 20 }} />
          </Box>
          <Typography
            sx={{
              fontFamily: 'Inter',
              fontWeight: 600,
              fontSize: '16px',
              lineHeight: '150%',
              letterSpacing: 0,
              color: '#212D98',
              textAlign: 'center',
            }}
          >
            Previous Bookings
          </Typography>
        </Box>

        {/* Main centered content */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: 1,
          }}
        >
          <Box
            component="span"
            sx={{
              fontSize: '40px',
              mr: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            🛫
          </Box>
          <Typography
            sx={{
              fontFamily: 'Inter',
              fontWeight: 700,
              fontSize: '32px',
              lineHeight: '150%',
              letterSpacing: 0,
              color: '#000000',
              verticalAlign: 'middle',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            Plan your next journey with ease!
          </Typography>
        </Box>

        <Typography
          sx={{
            fontFamily: 'Inter',
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '160%',
            letterSpacing: 0,
            color: '#000000',
            maxWidth: '616px',
            textAlign: 'center',
          }}
        >
          Book your flight in just 4 quick steps — choose your trip, enter
          passenger details, pick add-ons, and confirm payment. It only takes a
          few minutes!
        </Typography>

        <Button
          sx={{
            width: '180px',
            height: '50px',
            borderRadius: '4px',
            backgroundColor: '#212D98',
            color: '#fff',
            padding: '13px 32px',
            fontSize: '16px',
            fontWeight: 600,
            textTransform: 'none',
            mt: '32px',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#192273',
            },
          }}
          onClick={handleNavigate}
        >
          Start Booking!!
        </Button>
      </Paper>
    </Box>
  );
};
