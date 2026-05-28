import { Link as RouterLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCharacters, type Character } from '../services/harryPotterApi';
import { BackButton } from '../components/BackButton';
import {
  Box,
  Heading,
  Input,
  Button,
  SimpleGrid,
  Image,
  Text,
  Spinner,
  Flex
} from '@chakra-ui/react';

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
    <Box minH="100vh" bg="gray.50" p={8}>
      <Box maxW="6xl" mx="auto">
        <BackButton />

        <Heading as="h1" size="xl" textAlign="center" mb={6}>
          Personajes de Harry Potter
        </Heading>

        {/* Formulario de Búsqueda */}
        <Flex as="form" maxW="md" mx="auto" mb={10} onSubmit={(e) => e.preventDefault()} gap={2}>
          <Input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar personaje..."
            bg="white"
          />
          <Button colorScheme="blue" type="submit">
            Buscar
          </Button>
        </Flex>

        {isLoading ? (
          <Flex justify="center" mt={20}>
            <Spinner size="xl" color="blue.500" />
          </Flex>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
            {filteredCharacters.length > 0 ? (
              filteredCharacters.map((char) => (
                <Box as={RouterLink} to={`/api-detail/${char.id}`} key={char.id} bg="white" rounded="md" shadow="sm" border="1px" borderColor="gray.200" overflow="hidden">
                  <Image
                    src={char.image || "https://placehold.co/400x500?text=Sin+Imagen"}
                    alt={char.name}
                    h="250px"
                    w="100%"
                    objectFit="cover"
                  />
                  <Box p={4}>
                    <Heading size="md" mb={2} noOfLines={1}>
                      {char.name}
                    </Heading>
                    <Text fontSize="sm" color="gray.600">
                      Actor: {char.actor || 'Desconocido'}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Casa: {char.house || 'Desconocida'}
                    </Text>
                  </Box>
                </Box>
              ))
            ) : (
              <Text textAlign="center" gridColumn="1 / -1" color="gray.500">
                No se encontraron personajes.
              </Text>
            )}
          </SimpleGrid>
        )}
      </Box>
    </Box>
  );
}
