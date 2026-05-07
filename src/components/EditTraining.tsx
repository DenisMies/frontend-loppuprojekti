import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import TrainingForm from "./TrainingForm";
import type { Training } from "../types";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";
import type { TrainingInput } from "../types";

type Props = {
  training: Training;
  handleUpdate: (id: number, updatedTraining: TrainingInput) => void;
};

export default function EditTraining({ training, handleUpdate }: Props) {
  const [open, setOpen] = useState(false);

  const [editedTraining, setEditedTraining] = useState({
    activity: "",
    duration: 0,
    date: "",
    customer: ""
  });

  const handleOpen = () => {
    setEditedTraining({
      activity: training.activity,
      duration: training.duration,
      date: training.date,
      customer: ""
    });
    setOpen(true);
  };

  const handleSave = () => {
    const updated = {
      ...editedTraining,
      date: new Date(editedTraining.date).toISOString()
    };
    handleUpdate(training.id, updated);
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="Edit">
        <IconButton size="small" onClick={handleOpen}>
          <EditIcon/>
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Training</DialogTitle>
        <TrainingForm
          training={editedTraining}
          setTraining={setEditedTraining}
          customers={[]}
        />
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}