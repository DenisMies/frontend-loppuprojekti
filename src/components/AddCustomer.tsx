import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import CustomerForm from "./CustomerForm";
import type { Customer } from "../types";

type Props = {
  fetchCustomers: () => void;
};

export default function AddCustomer({ fetchCustomers }: Props) {
  const [open, setOpen] = useState(false);

  const [newCustomer, setNewCustomer] = useState<Customer>({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    streetaddress: "",
    postcode: "",
    city: ""
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const addCustomer = () => {
    if (!newCustomer.firstname || !newCustomer.lastname) {
      alert("First name and last name are required");
      return;
    }

    fetch(import.meta.env.VITE_API_URL + "/customers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newCustomer)
    })
      .then(() => {
        handleClose();

        setNewCustomer({
          firstname: "",
          lastname: "",
          email: "",
          phone: "",
          streetaddress: "",
          postcode: "",
          city: ""
        });

        fetchCustomers();
      });
  };

  return (
    <>
      <Button variant="contained" onClick={handleOpen}>
        Add Customer
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add Customer</DialogTitle>
        <CustomerForm
          customer={newCustomer}
          setCustomer={setNewCustomer}
        />
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={addCustomer}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}