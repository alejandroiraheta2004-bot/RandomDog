import RandomDog from './components/RandomDog'
import DogBreeds from './components/DogBreeds'
import DogByBreed from './components/DogByBreed'

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
                    🐕 Tu Primer Perro con Fetch
                </h1>
                <p className="text-center text-gray-600 mb-8 text-sm md:text-base">
                    Explora imágenes aleatorias de perros y descubre todas las razas
                </p>
                
                <div className="flex flex-col gap-6">
                    {/* Primera fila - dos columnas en desktop */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <RandomDog />
                        <DogBreeds />
                    </div>
                    
                    {/* Segunda fila - ancho completo */}
                    <DogByBreed />
                </div>
            </div>
        </div>
    )
}

export default App
