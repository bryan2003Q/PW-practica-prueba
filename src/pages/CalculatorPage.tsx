import { useState } from 'react';
import { BackButton } from '../components/BackButton';
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Container,
  Paper
} from '@mui/material';

export default function CalculatorPage() {
  const [number1, setNumber1] = useState<string | number>("")
  const [number2, setNumber2] = useState<string | number>("")

  const calculateSum = () => {
    const sum = Number(number1) + Number(number2);
    alert(`El resultado de la suma es: ${sum}`);

    setNumber1("");
    setNumber2("");
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="md">
        <BackButton />
        
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
          Calculadora
        </Typography>

        <Paper elevation={1} sx={{ p: 4, maxWidth: 400, mx: 'auto', borderRadius: 2 }}>
          <Stack spacing={3}>
            <TextField
              label="Select Number 1"
              type="number"
              value={number1}
              onChange={(e) => setNumber1(e.target.value)}
              fullWidth
              variant="outlined"
            />
            
            <TextField
              label="Select Number 2"
              type="number"
              value={number2}
              onChange={(e) => setNumber2(e.target.value)}
              fullWidth
              variant="outlined"
            />

            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              onClick={calculateSum}
              sx={{ mt: 2 }}
            >
              Calculate sum
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
