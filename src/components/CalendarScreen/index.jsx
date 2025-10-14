import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useDispatch, useSelector } from 'react-redux';
import { selectDate } from '../../redux/slices/calendarSlice';
import { dummyData } from '../../data/dummyData';

const localizer = momentLocalizer(moment);

const CalendarView = ({ onDateClick }) => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.calendar.calendarData);

  const events = Object.keys(data).map((dateStr) => ({
    title: 'Event',
    start: moment(dateStr, 'DD-MM-YYYY').toDate(),
    end: moment(dateStr, 'DD-MM-YYYY').toDate(),
  }));

  const handleSelectSlot = (slotInfo) => {
    const clickedDate = moment(slotInfo.start).format('DD-MM-YYYY');
    dispatch(selectDate(clickedDate));
    onDateClick(clickedDate);
  };

  const handleEventClick = (event) => {
    // console.log({event})
  };

  return (
    <div style={{ height: '80vh' }}>
      <Calendar
        localizer={localizer}
        events={events}
        selectable
        startAccessor="start"
        endAccessor="end"
        views={['month', 'week', 'day']}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={(event) => handleEventClick(event)}
        dayPropGetter={(date) => {
          const dateStr = moment(date).format('DD-MM-YYYY');
          if (dummyData[dateStr]) {
            return {
              style: {
                backgroundColor: '#d0f0c0', // light green highlight
              },
            };
          }
          return {};
        }}
      />
    </div>
  );
};

export default CalendarView;