export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4hover:text-blue-600 transition-colors cursor-pointer">
          albastudio
        </h1>
        <p className="text-xl text-gray-300">
          Yakında burada harika şeyler olacak...
        </p>
        <button className="mt-8 px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors">
          Keşfet
        </button>
      </div>
    </div>
  )
}