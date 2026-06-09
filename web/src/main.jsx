import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// `createRoot(...).render(...)` est le point de départ de toute app React :
// on dit à React "prends la <div id="root"> de index.html et affiche <App/>
// dedans".
//
// 💡 <StrictMode> est un outil de dev qui aide à repérer les bugs. Effet de
//    bord à connaître : en développement (et SEULEMENT en dev), il monte puis
//    remonte chaque composant une fois → un `useEffect` se déclenche DEUX fois.
//    Tu verras donc parfois 2 requêtes dans l'onglet Réseau alors que tu n'as
//    écrit qu'un seul `fetch`. C'est normal, ça disparaît en build de prod.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
