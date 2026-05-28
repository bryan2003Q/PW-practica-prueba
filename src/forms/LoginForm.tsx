import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// 1. ZOD: Definimos el esquema y las reglas de validación
const loginSchema = z.object({
  email: z.string().min(1, "El correo es obligatorio").email("Debe ser un correo válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres")
})

// Extraemos el tipo de dato para Typescript automáticamente
type LoginFormInputs = z.infer<typeof loginSchema>

export function LoginForm() {
  // 2. Configuramos React Hook Form conectándolo con Zod
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema)
  })

  // 3. Función que se ejecuta solo si pasa todas las validaciones
  const onSubmit = (data: LoginFormInputs) => {
    console.log("Datos válidos listos para enviar al backend:", data)
    alert("¡Formulario validado correctamente! Revisa la consola.")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-sm border rounded-lg shadow-md bg-white">
      <h2 className="text-xl font-bold mb-4">Iniciar Sesión</h2>
      
      {/* Campo Email */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Correo Electrónico</label>
        <input 
          {...register("email")} 
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
          placeholder="tu@email.com" 
        />
        {/* Si hay error, lo mostramos en rojo */}
        {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>}
      </div>

      {/* Campo Contraseña */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Contraseña</label>
        <input 
          type="password" 
          {...register("password")} 
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
        {/* Si hay error, lo mostramos en rojo */}
        {errors.password && <span className="text-red-500 text-sm mt-1">{errors.password.message}</span>}
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white font-medium p-2 rounded hover:bg-blue-700 transition">
        Enviar
      </button>
    </form>
  )
}
