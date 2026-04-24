import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function AlunoEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [idade, setIdade] = useState("");
    const [peso, setPeso] = useState("");
    const [personal, setPersonal] = useState("");

    const [personais, setPersonais] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const alunoResponse = await api.get("/alunos");
                const aluno = alunoResponse.data.find((a) => a._id === id);

                if (aluno) {
                    setNome(aluno.nome);
                    setEmail(aluno.email);
                    setIdade(aluno.idade || "");
                    setPeso(aluno.peso || "");
                    setPersonal(aluno.personal?._id || "");
                }

                const personalResponse = await api.get("/personais");
                setPersonais(personalResponse.data);

            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/alunos/${id}`, {
                nome,
                email,
                idade: Number(idade),
                peso: Number(peso),
                personal
            });

            alert("Aluno atualizado com sucesso!");
            navigate("/alunos");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao atualizar aluno.");
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Aluno</h2>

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
                    <button type="submit">Salvar</button>
                </div>

            </form>
        </div>
    );
}

export default AlunoEdit;