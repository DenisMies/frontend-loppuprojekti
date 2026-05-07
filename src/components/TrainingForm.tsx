import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import type { CustomerData } from "../types";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";


type Props = {
  training: {
    activity: string;
    duration: number | "";
    date: string;
    customer: string;
  };
  setTraining: React.Dispatch<React.SetStateAction<any>>;
  customers: CustomerData[];
};

export default function TrainingForm({ training, setTraining, customers}: Props) {
  return (
    <DialogContent>
      <TextField
        label="Activity"
        fullWidth
        margin="dense"
        value={training.activity}
        onChange={(e) =>
          setTraining({ ...training, activity: e.target.value })
        }
      />
      <TextField
        label="Duration"
        type="number"
        fullWidth
        margin="dense"
        value={training.duration}
        onChange={(e) => {
          const value = e.target.value;
        
          setTraining({
            ...training,
            duration: value === "" ? "" : Number(value)
          });
        }}
      />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateTimePicker
            label="Date"
            value={training.date ? dayjs(training.date) : null}
            onChange={(newValue) =>
            setTraining({
                ...training,
                date: newValue ? newValue.toISOString() : ""
            })
            }
        />
        </LocalizationProvider>
      {/* // customer dropdown */}
      <TextField
        select
        label="Customer"
        fullWidth
        margin="dense"
        value={training.customer}
        onChange={(e) =>
          setTraining({ ...training, customer: e.target.value })
        }
      >
        <MenuItem value="">
          <em>Select customer</em>
        </MenuItem>

        {customers.map((c) => (
          <MenuItem
            key={c._links.self.href}
            value={c._links.self.href}
          >
            {c.firstname} {c.lastname}
          </MenuItem>
        ))}
      </TextField>
    </DialogContent>
  );
}