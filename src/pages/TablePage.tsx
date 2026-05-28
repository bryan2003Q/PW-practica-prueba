import { BackButton } from '../components/BackButton';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Container
} from '@mui/material';

export default function TablePage() {
  const tableData = [
    { id: 1, name: 'Carlos Mendoza', role: 'Desarrollador Frontend', status: 'Activo', email: 'carlos@ejemplo.com' },
    { id: 2, name: 'Ana Sofía', role: 'Diseñadora UI/UX', status: 'Inactivo', email: 'ana@ejemplo.com' },
    { id: 3, name: 'Luis Pérez', role: 'DevOps Engineer', status: 'Activo', email: 'luis@ejemplo.com' },
    { id: 4, name: 'María Gómez', role: 'Scrum Master', status: 'En Vacaciones', email: 'maria@ejemplo.com' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Activo': return 'success';
      case 'Inactivo': return 'error';
      default: return 'warning';
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="lg">
        <BackButton />

        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
          Directorio de Empleados
        </Typography>

        <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombre y Correo</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Rol / Cargo</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Estado</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((person) => (
                <TableRow
                  key={person.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'action.hover' } }}
                >
                  <TableCell component="th" scope="row">
                    <Typography variant="subtitle2" sx={{ fontWeight: 'medium' }}>
                      {person.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {person.email}
                    </Typography>
                  </TableCell>
                  <TableCell>{person.role}</TableCell>
                  <TableCell>
                    <Chip 
                      label={person.status} 
                      color={getStatusColor(person.status) as any} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button color="primary" size="small">
                      Editar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
}
