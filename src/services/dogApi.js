const API_BASE_URL = 'https://dog.ceo/api'

/**
 * Obtiene una imagen aleatoria de un perro
 */
export const getRandomDogImage = async () => {
    const response = await fetch(`${API_BASE_URL}/breeds/image/random`)
    const data = await response.json()
    return data.message
}

/**
 * Obtiene el listado completo de razas
 */
export const getAllBreeds = async () => {
    const response = await fetch(`${API_BASE_URL}/breeds/list/all`)
    const data = await response.json()
    return Object.keys(data.message)
}

/**
 * Obtiene una imagen aleatoria de una raza específica
 */
export const getBreedImage = async (breed) => {
    const response = await fetch(`${API_BASE_URL}/breed/${breed}/images/random`)
    const data = await response.json()
    return data.message
}
