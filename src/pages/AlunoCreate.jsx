import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/form.css";

function AlunoCreate() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [idade, setIdade] = useState("");
    const [peso, setPeso] = useState("");
    const [personal, setPersonal] = useState("");

    const [personais, setPersonais] = useState([]);

    useEffect(() => {
        const fetchPersonais = async () => {
            try {
                const response = await api.get("/personais");
                setPersonais(response.data);
            } catch (error) {
                console.error("Erro ao buscar personais:", error);
            }
        };

        fetchPersonais();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/alunos", {
                nome,
                email,
                idade: Number(idade),
                peso: Number(peso),
                personal,
            });

            console.log("Resposta da API:", response.data);

            setNome("");
            setEmail("");
            setIdade("");
            setPeso("");
            setPersonal("");
            alert("Aluno criado com sucesso!");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao criar aluno.");
        }
    };

    return (
        <div className="create-container">
            <h2>Criar Aluno</h2>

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
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Idade</label>
                    <input
                        type="number"
                        min="0"
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Peso (kg)</label>
                    <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={peso}
                        onChange={(e) => setPeso(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Personal</label>
                    <select
                        value={personal}
                        onChange={(e) => setPersonal(e.target.value)}
                        required
                    >
                        <option value="">Selecione um personal</option>

                        {personais.map((p) => (
                            <option key={p._id} value={p._id}>
                                {p.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row button-row">
                    <button type="submit">Criar</button>
                </div>

            </form>
        </div>
    );
}

export default AlunoCreate;