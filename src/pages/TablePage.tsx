import { BackButton } from '../components/BackButton';

export default function TablePage() {
  // Simulamos unos datos falsos (Mock Data) que normalmente vendrían de una base de datos
  const tableData = [
    { id: 1, name: 'Carlos Mendoza', role: 'Desarrollador Frontend', status: 'Activo', email: 'carlos@ejemplo.com' },
    { id: 2, name: 'Ana Sofía', role: 'Diseñadora UI/UX', status: 'Inactivo', email: 'ana@ejemplo.com' },
    { id: 3, name: 'Luis Pérez', role: 'DevOps Engineer', status: 'Activo', email: 'luis@ejemplo.com' },
    { id: 4, name: 'María Gómez', role: 'Scrum Master', status: 'En Vacaciones', email: 'maria@ejemplo.com' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Usamos nuestro nuevo componente reutilizable */}
        <BackButton />

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Directorio de Empleados</h1>

        {/* Contenedor de la Tabla con sombra y bordes redondeados */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">

              {/* Cabecera (Thead) */}
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Nombre y Correo</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Rol / Cargo</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Estado</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Acción</th>
                </tr>
              </thead>

              {/* Cuerpo de la tabla (Tbody) */}
              <tbody>
                {tableData.map((person) => (
                  <tr key={person.id} className="bg-white border-b hover:bg-gray-50 transition-colors">

                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{person.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{person.email}</div>
                    </td>

                    <td className="px-6 py-4">
                      {person.role}
                    </td>

                    <td className="px-6 py-4">
                      {/* Lógica simple para cambiar el color del 'Badge' según el estado */}
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium 
                        ${person.status === 'Activo' ? 'bg-green-100 text-green-800' :
                          person.status === 'Inactivo' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'}`}
                      >
                        {person.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button className="font-medium text-indigo-600 hover:text-indigo-900 hover:underline">
                        Editar
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
