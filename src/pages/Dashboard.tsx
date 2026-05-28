import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import {
  Box,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Container,
} from '@mui/material';

export default function Dashboard() {
  const email = useAuthStore(state => state.email);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const DashboardCard = ({ title, desc, to }: { title: string, desc: string, to: string }) => (
    <Card elevation={1} sx={{ height: '100%' }}>
      <CardActionArea component={RouterLink} to={to} sx={{ height: '100%', p: 2 }}>
        <CardContent>
          <Typography variant="h6" color="primary" gutterBottom>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {desc}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="lg">
        {/* Cabecera del Dashboard */}
        <Box 
          sx={{ 
            bgcolor: 'background.paper', 
            p: 3, 
            mb: 4, 
            borderRadius: 2, 
            boxShadow: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box>
            <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold' }}>
              Panel de Control
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              Bienvenido, <b>{email}</b>
            </Typography>
          </Box>
          <Button onClick={handleLogout} color="error" variant="outlined">
            Cerrar Sesión
          </Button>
        </Box>

        {/* Tarjetas de Navegación */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <DashboardCard title="Calculadora" desc="Ir a la página de la calculadora" to="/calculator" />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <DashboardCard title="Tabla" desc="Ir a la página de la tabla de empleados" to="/table" />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <DashboardCard title="API de Harry Potter" desc="Ir a buscar personajes" to="/api-search" />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
