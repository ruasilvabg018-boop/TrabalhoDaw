import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function ExercicioCreate() {
    const [nome, setNome] = useState("");
    const [limiteCarga, setLimiteCarga] = useState("");
    const [grupoMuscularAlvo, setGrupoMuscularAlvo] = useState("");
    const [perfilResistencia, setPerfilResistencia] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/exercicios", {
                nome,
                limiteCarga: Number(limiteCarga),
                grupoMuscularAlvo,
                perfilResistencia,
            });

            console.log("Resposta da API:", response.data);

            setNome("");
            setLimiteCarga("");
            setGrupoMuscularAlvo("");
            setPerfilResistencia("");
            alert("Exercício criado com sucesso!");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao criar exercício.");
        }
    };

    return (
        <div className="create-container">
            <h2>Criar Exercício</h2>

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
                    <button type="submit">Criar</button>
                </div>

            </form>
        </div>
    );
}

export default ExercicioCreate;