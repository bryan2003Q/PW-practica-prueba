export interface Character {
  id: string;
  name: string;
  house: string;
  image: string;
  actor: string;
}

// Interfaz extendida para la página de detalles
export interface CharacterDetail extends Character {
  species: string;
  gender: string;
  dateOfBirth: string | null;
  patronus: string;
  ancestry: string;
}

// Función que se encarga exclusivamente de traer todos los datos
export const getCharacters = async (): Promise<Character[]> => {
  const response = await fetch('https://hp-api.onrender.com/api/characters');
  
  if (!response.ok) {
    throw new Error('Error al conectar con la API de Harry Potter');
  }

  const data = await response.json();
  const withImages = data.filter((char: Character) => char.image !== "");
  return withImages;
};

// Nueva función para traer el detalle de un solo personaje por ID
export const getCharacterById = async (id: string): Promise<CharacterDetail> => {
  const response = await fetch(`https://hp-api.onrender.com/api/character/${id}`);
  
  if (!response.ok) {
    throw new Error('Error al obtener el detalle del personaje');
  }

  const data = await response.json();
  // La API de Harry Potter devuelve un arreglo con 1 solo elemento cuando buscas por ID
  return data[0];
};
