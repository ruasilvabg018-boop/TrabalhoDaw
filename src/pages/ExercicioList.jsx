import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function ExercicioList() {
    const [exercicios, setExercicios] = useState([]);

    const fetchExercicios = async () => {
        try {
            const response = await api.get("/exercicios");
            setExercicios(response.data);
        } catch (error) {
            console.error("Erro ao buscar exercícios:", error);
        }
    };

    useEffect(() => {
        fetchExercicios();
    }, []);

    const deleteExercicio = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este exercício?");

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/exercicios/${id}`);
            fetchExercicios();
            alert("Exercício excluído com sucesso!");
        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro ao excluir exercício.");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Exercícios</h1>
            <Link to="/exercicios/create">
                <button className="edit-btn" style={{ marginBottom: '20px' }}>Novo Exercício</button>
            </Link>

            {exercicios.length === 0 && <p>Nenhum exercício cadastrado.</p>}

            {exercicios.map((exercicio) => (
                <div className="card" key={exercicio._id}>
                    <div>
                        <strong>{exercicio.nome}</strong>
                        <p>Limite de carga: {exercicio.limiteCarga}</p>
                        <p>Grupo muscular alvo: {exercicio.grupoMuscularAlvo}</p>
                        <p>Perfil de resistência: {exercicio.perfilResistencia}</p>
                    </div>

                    <div className="actions">
                        <Link to={`/exercicios/edit/${exercicio._id}`}>
                            <button className="edit-btn">Editar</button>
                        </Link>

                        <button
                            className="delete-btn"
                            onClick={() => deleteExercicio(exercicio._id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ExercicioList;