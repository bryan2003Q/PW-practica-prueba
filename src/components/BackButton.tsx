import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export function BackButton({ to = "/dashboard", label = "Volver al Dashboard" }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <Button 
      onClick={() => navigate(to)}
      startIcon={<ArrowBackIcon />}
      sx={{ mb: 3 }}
    >
      {label}
    </Button>
  );
}
