import Componente_navebar from "./components/Componente_navebar";
import Footer from "./components/Footer";
import Landind from "./components/Landind";
import Perfil from "./components/Perfil";

import DomeGallery from "./components/DomeGallery.jsx";

function App() {
  return (
    <main>
      <Componente_navebar />
      <Landind />
      <div className="flex flex-col min-h-screen justify-between">
        <button className="btn btn-error">asdasd</button>
        <Perfil />
        <DomeGallery />
        <Footer />
      </div>
    </main>
  );
}

export default App;
