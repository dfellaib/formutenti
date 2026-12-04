import { useEffect , useState } from 'react'
import FormUtenti from './components/FormUtenti.jsx'
import GrigliaUtenti from './components/GrigliaUtenti.jsx'


function App() {

  const URL = "http://localhost:3000/utenti";

  const [utenti, setUtenti] = useState([]);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState("");

  function aggiungi(utente) {
    try {
      const res = await fetch(URL, {
        method: "POST"
    })

    }
  }

  return (

      <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-4">

        <div className="container">
          <div className="row justify-content-center">
           
            <div className="col-12 col-xl-10">

            <div className="card shadow-sm rounded-4 border-1 p-4 p-md-5 bg-white">

              
              <div className="border-bottom pb-4 mb-5 text-center">
                  <h2 className="fw-semibold mb-0">Aggiungi Utenti</h2>
              </div>

              <div className="row justify-content-between gy-5 gx-md-5">
                <FormUtenti></FormUtenti>
                <GrigliaUtenti></GrigliaUtenti>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default App
