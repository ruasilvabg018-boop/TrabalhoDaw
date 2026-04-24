import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AlunoList from "./pages/AlunoList";
import AlunoCreate from "./pages/AlunoCreate";
import AlunoEdit from "./pages/AlunoEdit";
import ExercicioList from "./pages/ExercicioList";
import ExercicioCreate from "./pages/ExercicioCreate";
import ExercicioEdit from "./pages/ExercicioEdit";
import PersonalList from "./pages/PersonalList";
import PersonalCreate from "./pages/PersonalCreate";
import PersonalEdit from "./pages/PersonalEdit";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
          <div>
            <Link to="/" className="app-title">Academia</Link>
            <nav className="app-nav">
              <Link to="/alunos">Alunos</Link>
              <Link to="/exercicios">Exercícios</Link>
              <Link to="/personais">Personais</Link>
            </nav>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/alunos" element={<AlunoList />} />
            <Route path="/alunos/create" element={<AlunoCreate />} />
            <Route path="/alunos/edit/:id" element={<AlunoEdit />} />
            <Route path="/exercicios" element={<ExercicioList />} />
            <Route path="/exercicios/create" element={<ExercicioCreate />} />
            <Route path="/exercicios/edit/:id" element={<ExercicioEdit />} />
            <Route path="/personais" element={<PersonalList />} />
            <Route path="/personais/create" element={<PersonalCreate />} />
            <Route path="/personais/edit/:id" element={<PersonalEdit />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App
