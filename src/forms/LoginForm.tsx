import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Stack
} from "@mui/material";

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
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', bgcolor: 'background.default' }}>
      <Container maxWidth="xs">
        <Stack spacing={3} sx={{ alignItems: 'center', mb: 4 }}>
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            style={{ height: 40, width: 'auto' }}
          />
          <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold' }}>
            Sign in to your account
          </Typography>
        </Stack>

        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
              <TextField
                label="Email address"
                type="email"
                fullWidth
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                variant="outlined"
              />

              <TextField
                label="Password"
                type="password"
                fullWidth
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                variant="outlined"
              />

              {/* Mostramos el error general si falló el login */}
              {errors.root && (
                <Box sx={{ bgcolor: 'error.light', color: 'error.contrastText', p: 1.5, borderRadius: 1, textAlign: 'center', typography: 'body2' }}>
                  {errors.root.message}
                </Box>
              )}

              <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
                Sign in
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
