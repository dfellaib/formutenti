import { useEffect, useState } from "react";
function FormUtenti({onAggiungi}) {
    const [nome, setNome] = useState("")
    const [cognome, setCognome] = useState("")
    const [errore, setErrore] = useState("")

    function aggiungi(e) {
        e.preventDefault()
        if (nome.trim()=== "" || cognome()=== "") {
            setErrore("nome e cognome obbligatori")
        }
        onAggiungi({ nome: nome.trim(), cognome: cognome });
        setNome("");
        setOre("");
        setErrore("");
    }
    
    return (
            <div className="col-md-5">
                <h5 className="fw-bold text-uppercase mb-4">Aggiungi Utente</h5>
                <form id="formUtente">
                    <div className="mb-3">
                        <label htmlFor="nome" className="form-label fw-medium">Nome</label>
                        <input type="text" className="form-control form-control-lg" id="nome" required value={nome} onChange={(e) => setNome(e.target.value) }/>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="cognome" className="form-label fw-medium">Cognome</label>
                    <input type="text" className="form-control form-control-lg" id="cognome" required value={cognome} onChange={(e) => setCognome(e.target.value)} />
                    </div>
                <button type="submit" className="btn btn-success px-4 py-2 fw-medium" onSubmit={aggiungi}>Aggiungi</button>
                {errore !== "" && <p className="errore">{errore}</p>}
                </form>
            </div>
    );
}
export default FormUtenti;