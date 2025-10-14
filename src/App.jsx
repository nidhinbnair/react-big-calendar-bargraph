import { useState } from 'react';
import './App.css';
import CalendarScreen from '@/components/CalendarScreen';
import BarGraphModal from '@/modals/BarGraph';

function App() {
  const [open, setOpen] = useState(false);

  const handleDateClick = () => {
    setOpen(true);
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>
        React Big Calendar with Bar Graph
      </h2>
      <CalendarScreen onDateClick={handleDateClick} />
      <BarGraphModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

export default App;
