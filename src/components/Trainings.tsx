import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";
import TextField from "@mui/material/TextField";
/* import Button from "@mui/material/Button"; */
import { Box } from "@mui/material";
import type { Training, TrainingInput } from "../types";
import AddTraining from "./AddTraining";
import EditTraining from "./EditTraining";
import {IconButton} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import Tooltip from "@mui/material/Tooltip";


export default function Trainings() {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [search, setSearch] = useState("");

  // columns
  const columns: GridColDef[] = [
    { field: "activity", headerName: "Activity", flex: 1 },
    { field: "duration", headerName: "Duration (min)", flex: 1 },
    { field: "customer",
      headerName: "Customer",
      flex: 2,
      renderCell: (params: any) =>
        params.row.customer
          ? `${params.row.customer.firstname} ${params.row.customer.lastname}`
          : "No customer"
    },
    { field: "date",
      headerName: "Date",
      flex: 2,
      valueGetter: (value) =>
        dayjs(value).format("DD.MM.YYYY HH:mm")
    },
    // actions-sarake
    { field: "actions",
      headerName: "Actions",
      sortable: false,
      flex: 2,
      renderCell: (params: any) => (
        <>
          <EditTraining
            training={params.row}
            handleUpdate={updateTraining}
          />
          <Tooltip title="Delete">
            <IconButton
              color="error"
              size="small"
              onClick={() => deleteTraining(params.row.id)}
            >
              <DeleteIcon/>
            </IconButton>
          </Tooltip>
        </>
      )
    }
  ];

  // fetch
  const fetchTrainings = () => {
    fetch(import.meta.env.VITE_API_URL + "/gettrainings")
      .then(res => res.json())
      .then(data => setTrainings(data));
  };

  useEffect(() => {
    fetchTrainings();
  }, []);

  // delete
  const deleteTraining = (id: number) => {
    if (confirm("Delete this training?")) {
      fetch(import.meta.env.VITE_API_URL + "/trainings/" + id, {
        method: "DELETE"
      }).then(() => fetchTrainings());
    }
  };

  // update-edit
  const updateTraining = (id: number, updatedTraining: TrainingInput) => {
    fetch(import.meta.env.VITE_API_URL + "/trainings/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedTraining)
    }).then(() => fetchTrainings());
  };

  // search
  const filteredTrainings = trainings.filter(t =>
    `
      ${t.activity}
      ${t.duration}
      ${t.customer ? t.customer.firstname : ""} 
      ${t.customer ? t.customer.lastname : ""}
    `
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Trainings</h2>
      <Box
        sx={{
          display:"flex",
          justifyContent:"space-between",
          alignItems: "center",
          mb: 2
        }}
      >     
      <TextField
        label="Search"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ width: "40%" }}
      />
      <AddTraining fetchTrainings={fetchTrainings} />
      </Box>
      <div style={{ height: "70vh", width: "100%" }}>
        <DataGrid 
          rows={filteredTrainings}
          columns={columns}
        />
      </div>
    </div>
  );
}