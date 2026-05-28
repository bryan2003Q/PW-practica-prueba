import { useParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { useState, useEffect } from 'react';
import { getCharacterById, type CharacterDetail } from '../services/harryPotterApi';
import {
  Box,
  Typography,
  CircularProgress,
  Stack,
  Divider,
  Card,
  CardMedia,
  CardContent,
  Container,
} from '@mui/material';

export default function ApiDetailPage() {
  const { id } = useParams();

  const [character, setCharacter] = useState<CharacterDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        const data = await getCharacterById(id);
        setCharacter(data);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="sm">
        <Box sx={{ mb: 4 }}>
          <BackButton to="/api-search" label="Volver a la búsqueda" />
        </Box>

        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress size={60} />
          </Box>
        ) : character ? (
          <Card elevation={2} sx={{ borderRadius: 3 }}>
            <CardMedia
              component="img"
              height="400"
              image={character.image || "https://placehold.co/400x500?text=Sin+Imagen"}
              alt={character.name}
              sx={{ objectPosition: 'top' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                {character.name}
              </Typography>
              <Typography variant="subtitle1" color="primary" gutterBottom sx={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>
                {character.house || 'Casa Desconocida'}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Stack spacing={1.5} sx={{ color: 'text.secondary' }}>
                <Typography variant="body1">
                  <strong>Actor:</strong> {character.actor || 'No registrado'}
                </Typography>
                <Typography variant="body1">
                  <strong>Especie:</strong> {character.species}
                </Typography>
                <Typography variant="body1">
                  <strong>Ascendencia:</strong> {character.ancestry || 'Mestizo / Desconocido'}
                </Typography>
                <Typography variant="body1">
                  <strong>Patronus:</strong> {character.patronus || 'Ninguno'}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        ) : (
          <Box sx={{ bgcolor: 'error.light', color: 'error.contrastText', p: 3, borderRadius: 2, textAlign: 'center', mt: 4 }}>
            Error: Personaje no encontrado.
          </Box>
        )}
      </Container>
    </Box>
  );
}
