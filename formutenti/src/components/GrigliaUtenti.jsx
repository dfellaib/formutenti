import { useEffect, useState } from "react";


function GrigliaUtenti() {



    return (
        <div className="col-md-6">
            <h5 className="fw-bold text-uppercase mb-4">Utenti Registrati</h5>
            <div className="table-responsive">
                <table className="table align-middle mb-0">
                    <thead>
                        <tr className="border-bottom border-dark-subtle">
                            <th scope="col" className="pb-3 fw-semibold">nome</th>
                            <th scope="col" className="pb-3 fw-semibold">cognome</th>
                            <th scope="col" className="pb-3 fw-semibold text-end pe-3">azioni</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="py-3"></td>
                            <td className="py-3"></td>
                            <td className="py-3 text-end">
                                <div className="d-inline-flex gap-2">
                                    <button className="btn btn-warning btn-sm text-white px-3">Modifica</button>
                                    <button className="btn btn-danger btn-sm px-3">Cancella</button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default GrigliaUtenti;