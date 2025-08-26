import { Paper } from '@mui/material';

export const cardStyles = {
  detail: {
    margin: { xs: '0', md: '24px' },
    p: { xs: 3, md: 3 },
    borderRadius: 2,
    boxShadow: '0px 4px 15px 0px rgba(188, 192, 199, 0.15)',
  },

  boxStyle: {
    p: 3,
    // boxShadow: '0px 4px 15px 0px rgba(188, 192, 199, 0.15)',
  },

  libraryPaper: {
    p: 3,
  },

  libraryCard: {
    margin: { xs: '0', md: '24px' },
    borderRadius: 2,
    boxShadow: '0px 4px 15px 0px rgba(188, 192, 199, 0.15)',
  },

  searchResult: {
    margin: { xs: '0', md: '24px' },
    borderRadius: 2,
    boxShadow: '0px 4px 15px 0px rgba(188, 192, 199, 0.15)',
  },
};

export const gridContainerSpacing = 3;

export const radioGroupStyles = {
  label: { mr: 4 },
  '.MuiFormControlLabel-label': { fontSize: 14, color: '#1A1C1F' },
};

export const accordionStyles = {
  root: {
    margin: '0px 0px 24px',
    borderRadius: '8px',
  },
  summary: {
    padding: '0px 16px 0px 24px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '12px',
    pl: '24px !important',
    '.MuiAccordionSummary-content': { flexGrow: 'unset' },
  },
  details: {
    padding: '24px',
    display: 'block',
  },
  expandIcon: {
    width: '24px',
    height: '24px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
  },
};

export const MainBox = {
  box: {
    width: '97.7%',
    height: '694px',
    backgroundColor: '#BCC0C726',
    p: 2,
  },
};

export const MainPaper = {
  Paper: {
    width: '100%',
    height: '100%',
    borderRadius: '16px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
};

export const actionBarStyles = {
  readOnly: {
    px: 3,
    py: 2,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxSizing: 'border-box',
    borderBottom: 3,
    borderColor: '#EEEFF2',
  },
  library: {
    px: 3,
    py: 1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxSizing: 'border-box',
    borderBottom: 3,
    borderColor: '#EEEFF2',
  },

  items: {
    display: 'flex',
    gap: 2, // space between multiple buttons/icons
  },
};

export const buttonContainerStyles = {
  justiContent: 'flex-end',
};
