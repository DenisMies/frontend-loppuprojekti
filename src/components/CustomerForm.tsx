import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import type { Customer } from "../types";

type Props = {
  customer: Customer;
  setCustomer: React.Dispatch<React.SetStateAction<Customer>>;
};

export default function CustomerForm({ customer, setCustomer }: Props) {
  return (
    <DialogContent>
      <TextField
        label="First name"
        value={customer.firstname}
        onChange={(e) =>
          setCustomer({ ...customer, firstname: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="Last name"
        value={customer.lastname}
        onChange={(e) =>
          setCustomer({ ...customer, lastname: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="Email"
        value={customer.email}
        onChange={(e) =>
          setCustomer({ ...customer, email: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="Phone"
        value={customer.phone}
        onChange={(e) =>
          setCustomer({ ...customer, phone: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="Street"
        value={customer.streetaddress}
        onChange={(e) =>
          setCustomer({ ...customer, streetaddress: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="Postcode"
        value={customer.postcode}
        onChange={(e) =>
          setCustomer({ ...customer, postcode: e.target.value })
        }
        fullWidth
        margin="dense"
      />
      <TextField
        label="City"
        value={customer.city}
        onChange={(e) =>
          setCustomer({ ...customer, city: e.target.value })
        }
        fullWidth
        margin="dense"
      />
    </DialogContent>
  );
}