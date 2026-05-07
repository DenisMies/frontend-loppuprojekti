import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import CustomerForm from "./CustomerForm";
import type { Customer, CustomerData } from "../types";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";

type Props = {
  customer: CustomerData;
  handleUpdate: (url: string, updatedCustomer: Customer) => void;
};

export default function EditCustomer({ customer, handleUpdate }: Props) {
  const [open, setOpen] = useState(false);

  const [editCustomer, setEditCustomer] = useState<Customer>({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    streetaddress: "",
    postcode: "",
    city: ""
  });

  const handleOpen = () => {
    setEditCustomer({
      firstname: customer.firstname,
      lastname: customer.lastname,
      email: customer.email,
      phone: customer.phone,
      streetaddress: customer.streetaddress,
      postcode: customer.postcode,
      city: customer.city
    });

    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSave = () => {
    if (!editCustomer.firstname || !editCustomer.lastname) {
      alert("First name and last name are requred");
      return;
    }
    
    handleUpdate(customer._links.self.href, editCustomer);
    handleClose();
  };

  return (
    <>
      <Tooltip title="Edit">
        <IconButton size="small" onClick={handleOpen}>
          <EditIcon />
      </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Edit Customer</DialogTitle>
        <CustomerForm
          customer={editCustomer}
          setCustomer={setEditCustomer}
        />
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}