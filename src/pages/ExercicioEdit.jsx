import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function ExercicioEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [limiteCarga, setLimiteCarga] = useState("");
    const [grupoMuscularAlvo, setGrupoMuscularAlvo] = useState("");
    const [perfilResistencia, setPerfilResistencia] = useState("");

    useEffect(() => {
        const fetchExercicio = async () => {
            try {
                const response = await api.get("/exercicios");
                const exercicio = response.data.find((e) => e._id === id);

                if (exercicio) {
                    setNome(exercicio.nome);
                    setLimiteCarga(exercicio.limiteCarga || "");
                    setGrupoMuscularAlvo(exercicio.grupoMuscularAlvo || "");
                    setPerfilResistencia(exercicio.perfilResistencia || "");
                }
            } catch (error) {
                console.error("Erro ao carregar exercício:", error);
            }
        };

        fetchExercicio();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/exercicios/${id}`, {
                nome,
                limiteCarga: Number(limiteCarga),
                grupoMuscularAlvo,
                perfilResistencia
            });

            alert("Exercício atualizado com sucesso!");
            navigate("/exercicios");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao atualizar exercício.");
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Exercício</h2>

            <form className="create-form" onSubmit={handleSubmit}>

                <div className="form-row">
                    <label>Nome</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Limite de carga</label>
                    <input
                        type="number"
                        min="0"
                        value={limiteCarga}
                        onChange={(e) => setLimiteCarga(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Grupo muscular alvo</label>
                    <input
                        type="text"
                        value={grupoMuscularAlvo}
                        onChange={(e) => setGrupoMuscularAlvo(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Perfil de resistência</label>
                    <input
                        type="text"
                        value={perfilResistencia}
                        onChange={(e) => setPerfilResistencia(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Salvar</button>
                </div>

            </form>
        </div>
    );
}

export default ExercicioEdit;