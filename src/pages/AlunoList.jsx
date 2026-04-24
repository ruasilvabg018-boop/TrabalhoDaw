import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function AlunoList() {
    const [alunos, setAlunos] = useState([]);

    const getFotoUrl = (path) => {
        return path?.startsWith("/uploads") ? `${api.defaults.baseURL}${path}` : path;
    };

    const fetchAlunos = async () => {
        try {
            const response = await api.get("/alunos");
            setAlunos(response.data);
        } catch (error) {
            console.error("Erro ao buscar alunos:", error);
        }
    };

    useEffect(() => {
        fetchAlunos();
    }, []);

    const deleteAluno = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este aluno?");

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/alunos/${id}`);
            fetchAlunos();
            alert("Aluno excluído com sucesso!");
        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro ao excluir aluno.");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Alunos</h1>
            <Link to="/alunos/create">
                <button className="edit-btn" style={{ marginBottom: '20px' }}>Novo Aluno</button>
            </Link>

            {alunos.length === 0 && <p>Nenhum aluno cadastrado.</p>}

            {alunos.map((aluno) => (
                <div className="card" key={aluno._id}>
                    <div>
                        <strong>{aluno.nome}</strong>
                        <p>{aluno.email}</p>
                        <p>Idade: {aluno.idade}</p>
                        <p>Peso: {aluno.peso}kg</p>
                        {aluno.personal && (
                            <div>
                                <p><strong>Personal:</strong> {aluno.personal.nome}</p>
                                {aluno.personal.foto && (
                                    <img src={getFotoUrl(aluno.personal.foto)} alt={`Foto de ${aluno.personal.nome}`} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }} />
                                )}
                            </div>
                        )}
                    </div>

                    <div className="actions">
                        <Link to={`/alunos/edit/${aluno._id}`}>
                            <button className="edit-btn">Editar</button>
                        </Link>

                        <button
                            className="delete-btn"
                            onClick={() => deleteAluno(aluno._id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AlunoList;