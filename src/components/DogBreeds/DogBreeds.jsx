import { useState, useEffect } from 'react'
import { getAllBreeds } from '../../services/dogApi'

function DogBreeds() {
    const [breeds, setBreeds] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false

        const fetchBreeds = async () => {
            try {
                setLoading(true)
                const breedsList = await getAllBreeds()

                if (!cancelled) {
                    setBreeds(breedsList)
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

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                📋 Todas las Razas de Perros
            </h2>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
                    <p className="mt-4 text-gray-600">Cargando razas...</p>
                </div>
            ) : (
                <div className="max-h-96 overflow-y-auto">
                    <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {breeds.map((breed) => (
                            <li
                                key={breed}
                                className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-3 text-sm font-medium text-gray-700 hover:shadow-md transition-shadow duration-200 capitalize"
                            >
                                {breed}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="mt-4 text-center text-sm text-gray-500">
                Total: {breeds.length} razas
            </div>
        </div>
    )
}

export default DogBreeds
