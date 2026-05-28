import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  SimpleGrid,
} from '@chakra-ui/react';

export default function Dashboard() {
  const email = useAuthStore(state => state.email);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const DashboardCard = ({ title, desc, to }: { title: string, desc: string, to: string }) => (
    <Box as={RouterLink} to={to} display="block" bg="white" p={6} rounded="md" shadow="sm" border="1px" borderColor="gray.200" _hover={{ bg: "gray.50" }}>
      <Heading size="md" color="blue.600" mb={2}>
        {title}
      </Heading>
      <Text color="gray.600">
        {desc}
      </Text>
    </Box>
  );

  return (
    <Box minH="100vh" bg="gray.100" p={8}>
      <Box maxW="6xl" mx="auto">
        {/* Cabecera del Dashboard */}
        <Flex bg="white" rounded="md" shadow="sm" p={6} mb={8} justify="space-between" align="center">
          <Box>
            <Heading size="lg">Panel de Control</Heading>
            <Text mt={2}>
              Bienvenido, <b>{email}</b>
            </Text>
          </Box>
          <Button onClick={handleLogout} colorScheme="red" variant="outline">
            Cerrar Sesión
          </Button>
        </Flex>

        {/* Tarjetas de Navegación */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          <DashboardCard title="Calculadora" desc="Ir a la página de la calculadora" to="/calculator" />
          <DashboardCard title="Tabla" desc="Ir a la página de la tabla de empleados" to="/table" />
          <DashboardCard title="API de Harry Potter" desc="Ir a buscar personajes" to="/api-search" />
        </SimpleGrid>
      </Box>
    </Box>
  );
}
