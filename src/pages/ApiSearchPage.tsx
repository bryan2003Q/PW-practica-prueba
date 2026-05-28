import { Link as RouterLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCharacters, type Character } from '../services/harryPotterApi';
import { BackButton } from '../components/BackButton';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  CircularProgress,
  Container
} from '@mui/material';

export default function ApiSearchPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const data = await getCharacters();
        setCharacters(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error cargando los personajes:", error);
        setIsLoading(false);
      }
    };

    loadCharacters();
  }, []);

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="lg">
        <BackButton />

        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
          Personajes de Harry Potter
        </Typography>

        {/* Formulario de Búsqueda */}
        <Box 
          component="form" 
          onSubmit={(e) => e.preventDefault()} 
          sx={{ display: 'flex', gap: 2, maxWidth: 500, mx: 'auto', mb: 6 }}
        >
          <TextField
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar personaje..."
            fullWidth
            variant="outlined"
            size="small"
            sx={{ bgcolor: 'background.paper' }}
          />
          <Button variant="contained" color="primary" type="submit">
            Buscar
          </Button>
        </Box>

        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredCharacters.length > 0 ? (
              filteredCharacters.map((char) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={char.id}>
                  <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardActionArea component={RouterLink} to={`/api-detail/${char.id}`} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <CardMedia
                        component="img"
                        height="250"
                        image={char.image || "https://placehold.co/400x500?text=Sin+Imagen"}
                        alt={char.name}
                        sx={{ objectPosition: 'top' }}
                      />
                      <CardContent sx={{ flexGrow: 1, width: '100%' }}>
                        <Typography variant="h6" component="div" noWrap gutterBottom>
                          {char.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Actor: {char.actor || 'Desconocido'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Casa: {char.house || 'Desconocida'}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid size={{ xs: 12 }}>
                <Typography color="text.secondary" sx={{ textAlign: 'center' }}>
                  No se encontraron personajes.
                </Typography>
              </Grid>
            )}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
