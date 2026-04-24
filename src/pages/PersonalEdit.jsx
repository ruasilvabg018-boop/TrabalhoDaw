import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function PersonalEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [foto, setFoto] = useState("");
    const [fotoFile, setFotoFile] = useState(null);
    const [anosExperiencia, setAnosExperiencia] = useState("");
    const [telefone, setTelefone] = useState("");

    const getFotoUrl = (path) => {
        return path?.startsWith("/uploads") ? `${api.defaults.baseURL}${path}` : path;
    };

    useEffect(() => {
        const fetchPersonal = async () => {
            try {
                const response = await api.get("/personais");
                const personal = response.data.find((p) => p._id === id);

                if (personal) {
                    setNome(personal.nome);
                    setFoto(personal.foto || "");
                    setAnosExperiencia(personal.anosExperiencia || "");
                    setTelefone(personal.telefone || "");
                }
            } catch (error) {
                console.error("Erro ao carregar personal:", error);
            }
        };

        fetchPersonal();
    }, [id]);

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

            await api.put(`/personais/${id}`, formData);

            alert("Personal atualizado com sucesso!");
            navigate("/personais");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao atualizar personal.");
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Personal</h2>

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
                    {foto && (
                        <img
                            src={getFotoUrl(foto)}
                            alt={`Foto de ${nome}`}
                            style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "8px", marginBottom: "12px" }}
                        />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFotoFile(e.target.files[0])}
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
                    <button type="submit">Salvar</button>
                </div>

            </form>
        </div>
    );
}

export default PersonalEdit;