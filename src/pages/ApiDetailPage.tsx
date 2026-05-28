import { useParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { useState, useEffect } from 'react';
import { getCharacterById, type CharacterDetail } from '../services/harryPotterApi';

export default function ApiDetailPage() {
  // Extraemos el 'id' de la URL (el parámetro que definiste en tus rutas)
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
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-md mb-6">
        <BackButton to="/api-search" label="Volver a la búsqueda" />
      </div>

      {isLoading ? (
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mt-20"></div>
      ) : character ? (
        /* Plantilla de Detalles Aplicada y Modificada con JSX/Tailwind */
        <div className="flex flex-col w-full max-w-md p-6 bg-white text-gray-800 shadow-xl rounded-2xl border border-gray-100">
          <img
            src={character.image || "https://placehold.co/400x500?text=Sin+Imagen"}
            alt={character.name}
            className="flex-shrink-0 object-cover w-full h-64 rounded-xl sm:h-96 bg-gray-200 aspect-square mb-6 shadow-sm"
          />
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-1">{character.name}</h2>
            <span className="block pb-4 text-sm font-bold text-blue-600 uppercase tracking-widest">
              {character.house || 'Casa Desconocida'}
            </span>
            <div className="text-gray-600 leading-relaxed space-y-2 border-t pt-4">
              <p><strong>👨‍🎤 Actor:</strong> {character.actor || 'No registrado'}</p>
              <p><strong>🧬 Especie:</strong> {character.species}</p>
              <p><strong>🩸 Ascendencia:</strong> {character.ancestry || 'Mestizo / Desconocido'}</p>
              <p><strong>✨ Patronus:</strong> {character.patronus || 'Ninguno'}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-red-500 font-bold mt-10 bg-red-50 p-4 rounded-xl">
          Error: Personaje no encontrado.
        </div>
      )}
    </div>
  );
}
