import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid
} from "@mui/material";

function App() {
  return (
    <Container maxWidth="md" style={{ marginTop: "40px" }}>
      <Typography variant="h4" align="center" gutterBottom>
        🌾 Crop Advisory Dashboard
      </Typography>

      <Card elevation={4} style={{ padding: "20px", marginTop: "20px" }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Days After Sowing"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Temperature (°C)"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Humidity (%)"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="NDVI Value"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                style={{ backgroundColor: "#2e7d32" }}
              >
                Get Advisory
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}

export default App;
