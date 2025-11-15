import Hero from "./components/Hero";
import { FavoritesProvider } from "./context/FavoritesContext";

const App = () => {
  return (
    <FavoritesProvider>
      <div className="min-h-screen bg-gray-50">
        
        <Hero />
      </div>
    </FavoritesProvider>
  );
};
export default App;
