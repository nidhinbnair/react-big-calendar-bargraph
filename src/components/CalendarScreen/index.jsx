import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const CalendarScreen = () => {

  return (
    <div style={{ height: "80vh" }}>
      <Calendar
        localizer={localizer}
        selectable
        startAccessor="start"
        endAccessor="end"
        views={["month", "week", "day"]}
      />
    </div>
  );
};

export default CalendarScreen;