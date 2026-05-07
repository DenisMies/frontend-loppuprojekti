import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import TrainingForm from "./TrainingForm";
import type { CustomerData, TrainingInput } from "../types";

type Props = {
  fetchTrainings: () => void;
};

export default function AddTraining({ fetchTrainings }: Props) {
  const [open, setOpen] = useState(false);

  const [customers, setCustomers] = useState<CustomerData[]>([]);

  const [training, setTraining] = useState<TrainingInput>({
    activity: "",
    duration: "",
    date: "",
    customer: ""
  });

  //hae asiakkaat dropdowniin
  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL + "/customers")
      .then(res => res.json())
      .then(data => setCustomers(data._embedded.customers));
  }, []);

  //save training
  const handleSave = () => {
    if (!training.customer || !training.duration || !training.date || !training.activity) {
      alert("Fill all fields");
      return;
    }

  const newTraining = {
    ...training,
    date: new Date(training.date).toISOString()
  };

  fetch(import.meta.env.VITE_API_URL + "/trainings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newTraining)
  }).then(() => {
    fetchTrainings();
    setOpen(false);

    setTraining({
      activity: "",
      duration: "",
      date: "",
      customer: ""
    });
  });
};

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Add Training
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Training</DialogTitle>
        <TrainingForm
          training={training}
          setTraining={setTraining}
          customers={customers}
        />
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}