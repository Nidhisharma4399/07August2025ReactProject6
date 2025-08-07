import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import Swal from 'sweetalert2';
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';
import { Grid } from "@mui/material"; // ✅ Use standard Grid

function App() {
  const [bussiness_name, setBussiness_name] = useState('');
  const [businesscategory, setBusinessCategory] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:1337/api/bussinesscategories?filters[is_featured][$eq]=true`)
      .then((res) => {
        setBusinessCategory(res?.data?.data || []);
      })
      .catch((err) => {
        console.error('GET Error:', err.response?.data || err.message);
      });
  }, []);

  const sendData = async () => {
    const payload = {
      data: {
        bussiness_name,
      },
    };

    try {
      await axios.post(
        `http://localhost:1337/api/bussinesscategories`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'Data sent successfully.',
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Something went wrong!',
      });
    }
  };

  const handleChange = (e) => {
    setBussiness_name(e?.target?.value);
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Create Operation
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 5 }}>
        <TextField
          fullWidth
          name="bussiness_name"
          label="Enter your Business Name"
          variant="outlined"
          onChange={handleChange}
        />
        <Button variant="contained" color="primary" onClick={sendData}>
          Send
        </Button>
      </Box>



      <Grid container spacing={1} justifyContent="center">
        {businesscategory.slice(0, 20).map((cv, idx) => (
          <Grid
            key={cv.id || idx}
            display="flex"
            alignItems="center"
            textAlign="center"
          >
            <Card sx={{ boxShadow: 1, borderRadius: 2, width: 100 }}>
              <CardMedia
                component="img"
                height="60"
                image={cv.img_url || 'https://via.placeholder.com/70'}
                alt={cv.bussiness_name || 'Business'}
                sx={{ objectFit: 'contain', p: 0 }}
              />
              <CardContent sx={{ p: 1 }}>
                <Typography variant="body2" noWrap>
                  {cv.bussiness_name || 'No Name'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default App;
