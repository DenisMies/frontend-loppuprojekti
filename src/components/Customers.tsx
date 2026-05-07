import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import TextField from "@mui/material/TextField";
/* import Stack from "@mui/material/Stack"; */
import Button from "@mui/material/Button";
import type { Customer, CustomerData } from "../types";
import AddCustomer from "./AddCustomer";
import EditCustomer from "./EditCustomer";
import { exportCustomersToCSV } from "../utils/exportCSV";
import { Box } from "@mui/material";
import {IconButton} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import Tooltip from "@mui/material/Tooltip";


export default function Customers() {
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [search, setSearch] = useState("");

  // columns
  const columns: GridColDef[] = [
    { field: "firstname", headerName: "First name", flex: 1 },
    { field: "lastname", headerName: "Last name", flex: 1 },
    { field: "streetaddress", headerName: "Adress", flex: 2},
    { field: "postcode", headerName: "Postcode", flex: 1},
    { field: "city", headerName: "City", flex: 1},
    { field: "email", headerName: "Email", flex: 1 },
    { field: "phone", headerName: "Phone", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      width: 200,
      renderCell: (params: any) => (
        <>
          <EditCustomer
            customer={params.row}
            handleUpdate={updateCustomer}
          />
          <Tooltip title="Delete">
            <IconButton
              color="error"
              size="small"
              onClick={() => deleteCustomer(params.row._links.self.href)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      )
    }
  ];

  // fetch
  const fetchCustomers = () => {
    fetch(import.meta.env.VITE_API_URL + "/customers")
      .then(res => res.json())
      .then(data => setCustomers(data._embedded.customers));
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // delete
  const deleteCustomer = (link: string) => {
  if (confirm("Delete this customer?")) {
    fetch(link, {
      method: "DELETE"
    })
      .then(() => fetchCustomers());
  }
};

  // update-edit
  const updateCustomer = (url: string, updatedCustomer: Customer) => {
    fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedCustomer)
    })
      .then(() => fetchCustomers());
  };

  // seacrh
  const filteredCustomers = customers.filter(c =>
    ` 
      ${c.firstname} 
      ${c.lastname} 
      ${c.email} 
      ${c.phone} 
      ${c.postcode}
    `
      .toLowerCase()
      .includes(search.toLowerCase())
  ); 

  return (
    <div>
      <h2>Customers</h2>
      <Box
        sx={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center",
          mb: 2
        }}
      >                  
        <TextField
          label="Search"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{width: "40%"}}
        />
        <Box>
          <AddCustomer fetchCustomers={fetchCustomers} />
            <Button 
              onClick={() => exportCustomersToCSV(customers)}
              sx={{ml: 1}}
            >
              Export CSV
            </Button>
        </Box>
      </Box>
      <div style={{ height: "70vh", width: "100%" }} >
        <DataGrid
          rows={filteredCustomers}
          columns={columns}
          getRowId={(row) => row._links.self.href}
        />
      </div>
    </div>
  );
}