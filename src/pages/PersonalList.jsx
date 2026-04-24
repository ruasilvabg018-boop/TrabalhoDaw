import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function PersonalList() {
    const [personais, setPersonais] = useState([]);

    const getFotoUrl = (path) => {
        return path?.startsWith("/uploads") ? `${api.defaults.baseURL}${path}` : path;
    };

    const fetchPersonais = async () => {
        try {
            const response = await api.get("/personais");
            setPersonais(response.data);
        } catch (error) {
            console.error("Erro ao buscar personais:", error);
        }
    };

    useEffect(() => {
        fetchPersonais();
    }, []);

    const deletePersonal = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este personal?");

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/personais/${id}`);
            fetchPersonais();
            alert("Personal excluído com sucesso!");
        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro ao excluir personal.");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Personais</h1>
            <Link to="/personais/create">
                <button className="edit-btn" style={{ marginBottom: '20px' }}>Novo Personal</button>
            </Link>

            {personais.length === 0 && <p>Nenhum personal cadastrado.</p>}

            {personais.map((personal) => (
                <div className="card" key={personal._id}>
                    <div>
                        <strong>{personal.nome}</strong>
                        <p>Anos de experiência: {personal.anosExperiencia}</p>
                        <p>Telefone: {personal.telefone}</p>
                        {personal.foto && (
                            <img
                                src={getFotoUrl(personal.foto)}
                                alt={`Foto de ${personal.nome}`}
                                style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%", marginTop: "10px" }}
                            />
                        )}
                    </div>

                    <div className="actions">
                        <Link to={`/personais/edit/${personal._id}`}>
                            <button className="edit-btn">Editar</button>
                        </Link>

                        <button
                            className="delete-btn"
                            onClick={() => deletePersonal(personal._id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default PersonalList;