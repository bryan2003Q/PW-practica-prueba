import { useNavigate } from 'react-router-dom';
import { Button } from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export function BackButton({ to = "/dashboard", label = "Volver al Dashboard" }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <Button 
      onClick={() => navigate(to)}
      leftIcon={<ArrowBackIcon />}
      variant="link"
      colorScheme="blue"
      mb={6}
      fontWeight="medium"
    >
      {label}
    </Button>
  );
}
