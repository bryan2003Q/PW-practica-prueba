import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { getCharacters, type Character } from '../services/harryPotterApi';
import { BackButton } from '../components/BackButton';

export default function ApiSearchPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // useEffect usa nuestro nuevo servicio para traer los datos limpios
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
  }, []); // El arreglo vacío [] significa "ejecuta esto solo 1 vez al cargar"

  // Filtramos la lista basándonos en lo que escribe el usuario
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <BackButton />

        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Personajes de Harry Potter</h1>

        </div>

        {/* Barra de Búsqueda */}
        <form className="max-w-md mx-auto mb-12" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search" className="block mb-2.5 text-sm font-medium text-heading sr-only">Search</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg className="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
              </svg>
            </div>
            <input
              type="search"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-400 outline-none transition-all"
              placeholder="Search characters..."
              required
            />
            <button
              type="button"
              className="absolute end-1.5 bottom-1.5 text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-md text-xs px-3 py-1.5 focus:outline-none transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Grid de Tarjetas (Cards) */}
        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredCharacters.length > 0 ? (
              filteredCharacters.map((char) => (
                <Link
                  to={`/api-detail/${char.id}`}
                  key={char.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer flex flex-col"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 relative">
                    <img
                      src={char.image}
                      alt={char.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                      {char.house || 'Desconocida'}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{char.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">Actor: {char.actor}</p>
                    </div>
                    <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                      Ver detalles <span className="ml-1 group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-gray-500">
                No se encontraron personajes con el nombre "{searchTerm}".
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
