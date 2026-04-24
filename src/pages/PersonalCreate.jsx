import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function PersonalCreate() {
    const [nome, setNome] = useState("");
    const [fotoFile, setFotoFile] = useState(null);
    const [anosExperiencia, setAnosExperiencia] = useState("");
    const [telefone, setTelefone] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("nome", nome);
            if (fotoFile) {
                formData.append("foto", fotoFile);
            }
            formData.append("anosExperiencia", Number(anosExperiencia));
            formData.append("telefone", telefone);

            const response = await api.post("/personais", formData);

            console.log("Resposta da API:", response.data);

            setNome("");
            setFotoFile(null);
            setAnosExperiencia("");
            setTelefone("");
            alert("Personal criado com sucesso!");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao criar personal.");
        }
    };

    return (
        <div className="create-container">
            <h2>Criar Personal</h2>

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
                    <label>Foto</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFotoFile(e.target.files[0])}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Anos de experiência</label>
                    <input
                        type="number"
                        min="0"
                        value={anosExperiencia}
                        onChange={(e) => setAnosExperiencia(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Telefone</label>
                    <input
                        type="text"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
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

export default PersonalCreate;