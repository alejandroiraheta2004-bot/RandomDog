import { useState, useEffect } from 'react'

function DogByBreed() {
    const [breeds, setBreeds] = useState([])
    const [selectedBreed, setSelectedBreed] = useState('')
    const [dogImage, setDogImage] = useState(null)
    const [loading, setLoading] = useState(true)
    const [loadingImage, setLoadingImage] = useState(false)

    // Efecto para cargar la lista de razas al montar el componente
    useEffect(() => {
        let cancelled = false

        const fetchBreeds = async () => {
            try {
                const response = await fetch('https://dog.ceo/api/breeds/list/all')
                const data = await response.json()

                if (!cancelled) {
                    const breedsList = Object.keys(data.message)
                    setBreeds(breedsList)
                    // Seleccionar la primera raza por defecto
                    if (breedsList.length > 0) {
                        setSelectedBreed(breedsList[0])
                    }
                }
            } catch (error) {
                if (!cancelled) {
                    console.error('Error al cargar las razas:', error)
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        fetchBreeds()

        return () => {
            cancelled = true
        }
    }, [])

    // Efecto para cargar imagen cuando cambia la raza seleccionada
    useEffect(() => {
        if (!selectedBreed) return

        let cancelled = false

        const fetchDogImage = async () => {
            try {
                setLoadingImage(true)
                const response = await fetch(`https://dog.ceo/api/breed/${selectedBreed}/images/random`)
                const data = await response.json()

                if (!cancelled) {
                    setDogImage(data.message)
                }
            } catch (error) {
                if (!cancelled) {
                    console.error('Error al cargar la imagen:', error)
                }
            } finally {
                if (!cancelled) {
                    setLoadingImage(false)
                }
            }
        }

        fetchDogImage()

        return () => {
            cancelled = true
        }
    }, [selectedBreed]) // Se ejecuta cada vez que cambia la raza seleccionada

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex flex-col items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
                    <p className="mt-4 text-gray-600">Cargando razas...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                🔍 Buscar por Raza
            </h2>

            {/* Selector de razas */}
            <div className="mb-6">
                <label htmlFor="breed-select" className="block text-sm font-medium text-gray-700 mb-2">
                    Selecciona una raza:
                </label>
                <select
                    id="breed-select"
                    value={selectedBreed}
                    onChange={(e) => setSelectedBreed(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition capitalize bg-white"
                >
                    {breeds.map((breed) => (
                        <option key={breed} value={breed} className="capitalize">
                            {breed}
                        </option>
                    ))}
                </select>
            </div>

            {/* Imagen del perro */}
            <div className="w-full">
                {loadingImage ? (
                    <div className="flex flex-col items-center justify-center h-[400px] bg-gray-50 rounded-xl">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
                        <p className="mt-4 text-gray-600">Cargando imagen...</p>
                    </div>
                ) : (
                    <div className="relative w-full h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow-md">
                        <img
                            src={dogImage}
                            alt={`Perro de raza ${selectedBreed}`}
                            className="absolute inset-0 w-full h-full object-contain"
                        />
                    </div>
                )}
            </div>

            <p className="mt-4 text-center text-sm text-gray-500 capitalize">
                Raza actual: <span className="font-semibold">{selectedBreed}</span>
            </p>
        </div>
    )
}

export default DogByBreed
