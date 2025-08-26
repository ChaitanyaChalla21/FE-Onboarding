import { Outlet } from 'react-router-dom';
// import { AppBar } from './components/Header/AppBar';
import Header from './components/Header';
export const Common = () => {
  return (
    <main className="App">
      <Header>
        <Outlet /> 
      </Header>
    </main>
  );
};
