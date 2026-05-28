import { BackButton } from '../components/BackButton';
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Button,
  Text,
} from '@chakra-ui/react';

export default function TablePage() {
  const tableData = [
    { id: 1, name: 'Carlos Mendoza', role: 'Desarrollador Frontend', status: 'Activo', email: 'carlos@ejemplo.com' },
    { id: 2, name: 'Ana Sofía', role: 'Diseñadora UI/UX', status: 'Inactivo', email: 'ana@ejemplo.com' },
    { id: 3, name: 'Luis Pérez', role: 'DevOps Engineer', status: 'Activo', email: 'luis@ejemplo.com' },
    { id: 4, name: 'María Gómez', role: 'Scrum Master', status: 'En Vacaciones', email: 'maria@ejemplo.com' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Activo': return 'green';
      case 'Inactivo': return 'red';
      default: return 'yellow';
    }
  };

  return (
    <Box minH="100vh" bg="gray.50" p={8}>
      <Box maxW="6xl" mx="auto">
        <BackButton />

        <Heading as="h1" size="xl" color="gray.900" mb={8}>
          Directorio de Empleados
        </Heading>

        <Box bg="white" rounded="xl" shadow="md" overflow="hidden" border="1px" borderColor="gray.100">
          <TableContainer>
            <Table variant="simple" size="md">
              <Thead bg="gray.50">
                <Tr>
                  <Th fontWeight="semibold" textTransform="uppercase">Nombre y Correo</Th>
                  <Th fontWeight="semibold" textTransform="uppercase">Rol / Cargo</Th>
                  <Th fontWeight="semibold" textTransform="uppercase">Estado</Th>
                  <Th fontWeight="semibold" textTransform="uppercase" isNumeric>Acción</Th>
                </Tr>
              </Thead>
              <Tbody>
                {tableData.map((person) => (
                  <Tr key={person.id} _hover={{ bg: "gray.50" }} transition="background 0.2s">
                    <Td>
                      <Text fontWeight="medium" color="gray.900">{person.name}</Text>
                      <Text fontSize="xs" color="gray.500" mt={1}>{person.email}</Text>
                    </Td>
                    <Td>{person.role}</Td>
                    <Td>
                      <Badge colorScheme={getStatusColor(person.status)} px={2.5} py={1} rounded="full" textTransform="none" fontSize="xs">
                        {person.status}
                      </Badge>
                    </Td>
                    <Td isNumeric>
                      <Button variant="link" colorScheme="blue" size="sm" fontWeight="medium">
                        Editar
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </Box>
      </Box>
    </Box>
  );
}
