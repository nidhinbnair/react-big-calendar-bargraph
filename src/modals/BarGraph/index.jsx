import { useSelector } from "react-redux";
import { Modal, Box, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  p: 4,
  borderRadius: "10px",
};

const BarGraphModal = ({ open, onClose }) => {
  const selectedData = useSelector((state) => state.calendar.selectedData);
  const selectedDate = useSelector((state) => state.calendar.selectedDate);

  const chartData = selectedData.map((item) => {
    const [key, value] = Object.entries(item)[0];
    return { name: key, value };
  });

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        {chartData.length > 0 ? (
          <>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Data for {selectedDate}
            </Typography>
            <BarChart width={400} height={250} data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </>
        ) : (
          <Typography color="error">No data found for the selected date.</Typography>
        )}
      </Box>
    </Modal>
  );
};

export default BarGraphModal;