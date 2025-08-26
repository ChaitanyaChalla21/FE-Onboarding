import SideNavBar from './SideNavBar';

interface HeaderProps {
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ children }) => (
  <header>
    <SideNavBar>{children}</SideNavBar>    
  </header>
);

export default Header;
