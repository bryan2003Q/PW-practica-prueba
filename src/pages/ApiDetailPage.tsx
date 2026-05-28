import { useParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { useState, useEffect } from 'react';
import { getCharacterById, type CharacterDetail } from '../services/harryPotterApi';
import {
  Box,
  Flex,
  Heading,
  Text,
  Image,
  Spinner,
  Stack,
  Divider,
} from '@chakra-ui/react';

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
    <Flex minH="100vh" bg="gray.50" p={8} direction="column" align="center">
      <Box w="full" maxW="md" mb={6}>
        <BackButton to="/api-search" label="Volver a la búsqueda" />
      </Box>

      {isLoading ? (
        <Spinner size="xl" color="blue.600" mt={20} thickness="4px" />
      ) : character ? (
        <Box display="flex" flexDirection="column" w="full" maxW="md" p={6} bg="white" color="gray.800" shadow="xl" rounded="2xl" border="1px" borderColor="gray.100">
          <Image
            src={character.image || "https://placehold.co/400x500?text=Sin+Imagen"}
            alt={character.name}
            flexShrink={0}
            objectFit="cover"
            w="full"
            h={{ base: 64, sm: 96 }}
            rounded="xl"
            bg="gray.200"
            mb={6}
            shadow="sm"
          />
          <Box>
            <Heading as="h2" size="xl" fontWeight="extrabold" color="gray.900" mb={1}>
              {character.name}
            </Heading>
            <Text display="block" pb={4} fontSize="sm" fontWeight="bold" color="blue.600" textTransform="uppercase" letterSpacing="widest">
              {character.house || 'Casa Desconocida'}
            </Text>
            <Divider mb={4} />
            <Stack spacing={2} color="gray.600" lineHeight="relaxed">
              <Text><strong> Actor:</strong> {character.actor || 'No registrado'}</Text>
              <Text><strong> Especie:</strong> {character.species}</Text>
              <Text><strong> Ascendencia:</strong> {character.ancestry || 'Mestizo / Desconocido'}</Text>
              <Text><strong> Patronus:</strong> {character.patronus || 'Ninguno'}</Text>
            </Stack>
          </Box>
        </Box>
      ) : (
        <Box color="red.500" fontWeight="bold" mt={10} bg="red.50" p={4} rounded="xl">
          Error: Personaje no encontrado.
        </Box>
      )}
    </Flex>
  );
}
