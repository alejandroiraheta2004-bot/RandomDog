import { useState, useEffect } from 'react'

function RandomDog() {
    const [dogImage, setDogImage] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false

        // Función para obtener una imagen aleatoria de perro
        const fetchRandomDog = async () => {
            try {
                setLoading(true)
                const response = await fetch('https://dog.ceo/api/breeds/image/random')
                const data = await response.json()

                // Solo actualizar el estado si el componente sigue montado
                if (!cancelled) {
                    setDogImage(data.message)
                }
            } catch (error) {
                if (!cancelled) {
                    console.error('Error al cargar la imagen:', error)
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        fetchRandomDog()

        // Cleanup function para evitar actualizaciones duplicadas
        return () => {
            cancelled = true
        }
    }, []) // Array vacío = solo se ejecuta al montar el componente

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex flex-col items-center">
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-[500px]">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
                        <p className="mt-4 text-lg text-gray-600 font-medium">Cargando...</p>
                    </div>
                ) : (
                    <div className="w-full">
                        <div className="relative w-full h-[500px] bg-gray-100 rounded-xl overflow-hidden shadow-md">
                            <img
                                src={dogImage}
                                alt="Perro aleatorio"
                                className="absolute inset-0 w-full h-full object-contain"
                            />
                        </div>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105"
                        >
                            🎲 Ver otro perro
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default RandomDog
