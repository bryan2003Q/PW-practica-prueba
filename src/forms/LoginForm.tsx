import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Image,
  Text,
  Link,
  FormErrorMessage
} from "@chakra-ui/react";

const loginSchema = z.object({
  email: z.string().email("El email debe ser un correo válido"),
  password: z.string().min(6, "La contraseña debe tener mínimo 6 caracteres")
})

type LoginFormInputs = z.infer<typeof loginSchema>

export function LoginForm() {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema)
  })

  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const onSubmit = (data: LoginFormInputs) => {
    // Validación de "Sola cuenta" (Hardcoded) para la prueba
    if (data.email === "admin@admin.com" && data.password === "123456") {
      login(data.email)
      navigate("/dashboard")
    } else {
      // Mostramos un error general usando React Hook Form si no es el admin
      setError("root", {
        type: "manual",
        message: "Credenciales incorrectas. Usa admin@admin.com y clave: 123456"
      })
    }
  }

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50">
      <Stack spacing={8} mx="auto" maxW="lg" py={12} px={6} w="full">
        <Stack align="center">
          <Image
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            h={10}
            w="auto"
          />
          <Heading fontSize="2xl">Sign in to your account</Heading>
        </Stack>
        <Box rounded="lg" bg="white" boxShadow="lg" p={8}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={5}>
              <FormControl isInvalid={!!errors.email}>
                <FormLabel>Email address</FormLabel>
                <Input type="email" focusBorderColor="indigo.500" {...register("email")} />
                <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.password}>
                <Flex justify="space-between" align="center">
                  <FormLabel m={0}>Password</FormLabel>

                </Flex>
                <Input type="password" mt={2} focusBorderColor="indigo.500" {...register("password")} />
                <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
              </FormControl>

              {/* Mostramos el error general si falló el login */}
              {errors.root && (
                <Box bg="red.50" color="red.600" p={3} borderRadius="md" fontSize="sm" textAlign="center" fontWeight="medium" border="1px solid" borderColor="red.200">
                  {errors.root.message}
                </Box>
              )}

              <Button type="submit" size="lg" colorScheme="blue" mt={2}>
                Sign in
              </Button>
            </Stack>
          </form>


        </Box>
      </Stack>
    </Flex>
  );
}
