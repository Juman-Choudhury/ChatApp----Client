import { useInputValidation } from "6pp";
import {
  Button,
  Container,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { bgGradient } from "../../constants/color";
import { adminLogin, getAdmin } from "../../redux/thunk/admin";

const AdminLoging = () => {
  const dispatch = useDispatch();

  const { isAdmin } = useSelector((state) => state.auth);
  const SecretKey = useInputValidation("");

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(adminLogin(SecretKey.value));
  };

  useEffect(()=>{
    dispatch(getAdmin())
  },[dispatch])

  if (isAdmin) return <Navigate to="/admin/dashboard" />;
  return (
    <div style={{ backgroundImage: bgGradient }}>
      <Container
        component={"main"}
        maxWidth="xs"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Paper
          elevation={6}
          sx={{
            padding: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {
            <>
              <Typography variant="h5">Admin Login</Typography>

              <form
                style={{ width: "100%", marginTop: "1rem" }}
                onSubmit={submitHandler}
              >
                <TextField
                  required
                  fullWidth
                  label="Secret Key"
                  type="password"
                  margin="normal"
                  variant="outlined"
                  value={SecretKey.value}
                  onChange={SecretKey.changeHandler}
                />

                <Button
                  sx={{ marginTop: "1rem" }}
                  variant="contained"
                  fullWidth
                  color="primary"
                  type="submit"
                >
                  login
                </Button>
              </form>
            </>
          }
        </Paper>
      </Container>
    </div>
  );
};

export default AdminLoging;
