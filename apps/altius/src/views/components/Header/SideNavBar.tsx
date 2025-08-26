import * as React from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/images/logo.svg';

const CustomAppBar = styled(AppBar)({
  backgroundColor: '#fff',
  boxShadow: '2px',
  width: '100%',
});

const BlueTypography = styled(Typography)({
  color: '#1976d2', // MUI blue
  fontWeight: 'bold',
  letterSpacing: 1,
  display: 'inline',
});

const NormalTypography = styled(Typography)({
  color: '#1976d2',
  fontWeight: 'normal',
  display: 'inline',
  marginLeft: 2,
  letterSpacing: 1,
});

interface SideNavBarProps {
  children: React.ReactNode; // Accept children of any React node
}

export default function SideNavBar({ children }: SideNavBarProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }; //when i press on --- in the page then the setAnchoeEl is activate to that target element
  const handleMenuClose = () => setAnchorEl(null);
  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open); //check

  const menuItems = [
    {
      text: 'Flight Booking',
      icon: <ChevronRightIcon sx={{ color: '#1976d2' }} />,
      onClick: () => {
        navigate('/new-booking');
        setDrawerOpen(false);
      },
    },
  ];

  const drawerHeader = (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        px: 2,
        py: 1,
        borderBottom: '1px solid #eee',
      }}
    >
      <Typography variant="subtitle1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
        Menu
      </Typography>
      <IconButton onClick={toggleDrawer(false)}>
        <CloseIcon />
      </IconButton>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1, height: '100vh', position: 'relative' }}>
      <CustomAppBar position="static">
        <Toolbar sx={{ minHeight: 48 }}>
          {/* Menu icon */}
          <IconButton
            size="large"
            edge="start"
            sx={{ color: '#1976d2', mr: 1 }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
          {/* Logo placeholder */}
          <Box onclick={()=>navigate("/")}   sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <Box
              component="img"
              // have to get logo.svg here
              src={logo}
              alt="logo"
              sx={{ height: 24, mr: 1 }}
            />
            {/* ALTIUSFLY branding */}
            <BlueTypography variant="h6" sx={{ lineHeight: 1 }}>ALTIUS</BlueTypography>
            <NormalTypography variant="h6" sx={{ lineHeight: 1 }}>FLY</NormalTypography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />
          {/* Notification icon */}
          <IconButton size="large" color="inherit" sx={{ color: '#1976d2' }}>
            <Badge color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          {/* Account icon with Arrow */}
          <IconButton
            size="large"
            color="inherit"
            onClick={handleProfileMenuOpen}
            sx={{ color: '#1976d2', ml: 1 }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: '#eeeeee',
                color: '#1976d2',
                fontWeight: 'bold',
                fontSize: 18,
              }}
            ></Avatar>
            <ArrowDropDownIcon />
          </IconButton>
        </Toolbar>
      </CustomAppBar>

      {/* User menu */}
      {/* <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
        <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
      </Menu> */}

      {/* Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: 300,
            border: '2px solid #2196f3', // blue outline
            backgroundColor: '#fff',
          },
        }}
      >
        {drawerHeader}
        <List>
          {menuItems.map((item, idx) => (
            <ListItem disablePadding key={idx}>
              <ListItemButton onClick={item.onClick}>
                <ListItemText primary={item.text} />
                <ListItemIcon sx={{ minWidth: 0 }}>{item.icon}</ListItemIcon>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      
      {children}
      {/* all the children Comtent of all the pages will be rendered by this */}
    </Box>
  );
}
