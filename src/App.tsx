import { Link, Outlet } from "react-router";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";


function App() {
  return (
    <>
      <AppBar position="static" >
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1 }}>
            Personal Trainer
          </Typography>
          <Button component={Link} to="/" color="inherit">
            Customers
          </Button>
          <Button component={Link} to="/trainings" color="inherit">
            Trainings
          </Button>
          <Button component={Link} to="/calendar" color="inherit">
            Calendar
          </Button>
        </Toolbar>
      </AppBar>

      <div style={{ padding: "30px" }}>
        <Outlet />
      </div>     
    </>
  );
}

export default App;