import {Provider} from "./components/ui/provider.tsx";
import CocktailLibrary from "./components/cocktail_library/CocktailLibrary.tsx";

function App() {
  return <Provider>
    <CocktailLibrary/>
  </Provider>
}

export default App
