import SplitText from "./SplitText";


export default function Landind() {
  return (
    <main className="flex justify-center items-center h-screen bg-gray-900 text-white text-center">
      <div>
        <h5 className="text-5xl font-extrabold mb-4">¡Bienvenido!</h5>
        <SplitText
          text="¡Bienvenido!"
          className="text-6xl font-semibold text-center"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />
        <p className="text-lg mb-6">
          Escucha tus canciones favoritas, elige tus favoritas, descubre nuevos
          artistas y recomienda música a tus amigos.
        </p>
        <div>
          <a
            href="#"
            className="bg-purple-600 px-6 py-3 text-white rounded-lg hover:bg-purple-500 transition-all"
          >
            Empezar
          </a>
        </div>
      </div>
    </main>
  );
}
