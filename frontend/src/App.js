import React from 'react';
import Navbar from './components/Navbar';
import TicketList from './components/TicketList';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <TicketList />
    </div>
  );
}

export default App;
