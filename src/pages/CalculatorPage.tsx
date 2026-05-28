import { useState } from 'react';
import { BackButton } from '../components/BackButton';
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
} from '@chakra-ui/react';

export default function CalculatorPage() {
  const [number1, setNumber1] = useState<string | number>("")
  const [number2, setNumber2] = useState<string | number>("")

  const calculateSum = () => {
    const sum = Number(number1) + Number(number2);
    alert(`El resultado de la suma es: ${sum}`);

    setNumber1("");
    setNumber2("");
  };

  return (
    <Box minH="100vh" bg="gray.50" p={8}>
      <Box maxW="4xl" mx="auto">
        <BackButton />
        <Heading as="h1" size="xl" color="gray.900" mb={8}>Calculadora</Heading>

        <Box as="form" maxW="sm" mx="auto" bg="white" p={6} rounded="lg" shadow="sm" border="1px" borderColor="gray.200">
          <VStack spacing={5}>
            <FormControl>
              <FormLabel>Select Number 1:</FormLabel>
              <Input 
                type="number" 
                value={number1} 
                onChange={(e) => setNumber1(e.target.value)} 
                placeholder="0" 
                focusBorderColor="blue.500"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Select Number 2:</FormLabel>
              <Input 
                type="number" 
                value={number2} 
                onChange={(e) => setNumber2(e.target.value)} 
                placeholder="0" 
                focusBorderColor="blue.500"
              />
            </FormControl>

            <Button 
              w="full" 
              colorScheme="blue" 
              bgGradient="linear(to-r, cyan.500, blue.500)" 
              _hover={{ bgGradient: "linear(to-bl, cyan.500, blue.500)" }}
              onClick={calculateSum}
              mt={4}
            >
              Calculate sum
            </Button>
          </VStack>
        </Box>
      </Box>
    </Box>
  );
}
