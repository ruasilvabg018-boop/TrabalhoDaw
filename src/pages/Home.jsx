import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="container" style={{ paddingTop: "40px" }}>
            <h1>Academia Ruã</h1>
            <p style={{ color: "var(--color-slate-400)", fontSize: "1rem", marginBottom: "40px" }}>
                Bem-vindo de volta! Gerencie alunos, exercícios e personais da academia.
            </p>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px', 
                marginBottom: '40px'
            }}>
                <Link to="/alunos/create" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.05) 100%)',
                        border: '1px solid rgba(79, 70, 229, 0.2)',
                        borderRadius: '14px',
                        padding: '24px',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(79, 70, 229, 0.15) 0%, rgba(79, 70, 229, 0.1) 100%)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.borderColor = 'rgba(79, 70, 229, 0.4)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(79, 70, 229, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.05) 100%)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = 'rgba(79, 70, 229, 0.2)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                    }}>
                        <div>
                            <div style={{ fontSize: '2.4rem', marginBottom: '12px' }}>👥</div>
                            <h3 style={{ margin: '0 0 8px 0', color: '#ffffff', fontSize: '1.1rem' }}>Criar Aluno</h3>
                            <p style={{ margin: 0, color: 'var(--color-slate-400)', fontSize: '0.85rem' }}>
                                Novo membro para a academia
                            </p>
                        </div>
                    </div>
                </Link>

                <Link to="/exercicios/create" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
                        border: '1px solid rgba(16, 185, 129, 0.2)',
                        borderRadius: '14px',
                        padding: '24px',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.1) 100%)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.4)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(16, 185, 129, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.2)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                    }}>
                        <div>
                            <div style={{ fontSize: '2.4rem', marginBottom: '12px' }}>💪</div>
                            <h3 style={{ margin: '0 0 8px 0', color: '#ffffff', fontSize: '1.1rem' }}>Criar Exercício</h3>
                            <p style={{ margin: 0, color: 'var(--color-slate-400)', fontSize: '0.85rem' }}>
                                Novo exercício no banco de dados
                            </p>
                        </div>
                    </div>
                </Link>

                <Link to="/personais/create" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
                        border: '1px solid rgba(245, 158, 11, 0.2)',
                        borderRadius: '14px',
                        padding: '24px',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(245, 158, 11, 0.1) 100%)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.4)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(245, 158, 11, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.2)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                    }}>
                        <div>
                            <div style={{ fontSize: '2.4rem', marginBottom: '12px' }}>🏋️</div>
                            <h3 style={{ margin: '0 0 8px 0', color: '#ffffff', fontSize: '1.1rem' }}>Criar Personal</h3>
                            <p style={{ margin: 0, color: 'var(--color-slate-400)', fontSize: '0.85rem' }}>
                                Novo instrutor certificado
                            </p>
                        </div>
                    </div>
                </Link>
            </div>

            <div style={{
                background: 'var(--color-bg-secondary)',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                borderRadius: '14px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}>
                <h2 style={{ margin: '0 0 20px 0', color: '#ffffff' }}>Visualizar Tudo</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '12px'
                }}>
                    <Link to="/alunos" style={{ textDecoration: 'none' }}>
                        <button style={{
                            background: 'var(--color-indigo)',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            transition: 'all 0.3s ease',
                            width: '100%'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--color-indigo-hover)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(79, 70, 229, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'var(--color-indigo)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}>
                            Ver Alunos
                        </button>
                    </Link>
                    <Link to="/exercicios" style={{ textDecoration: 'none' }}>
                        <button style={{
                            background: 'var(--color-emerald)',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            transition: 'all 0.3s ease',
                            width: '100%'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--color-emerald-hover)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(16, 185, 129, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'var(--color-emerald)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}>
                            Ver Exercícios
                        </button>
                    </Link>
                    <Link to="/personais" style={{ textDecoration: 'none' }}>
                        <button style={{
                            background: 'var(--color-amber)',
                            color: '#000',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            transition: 'all 0.3s ease',
                            width: '100%'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--color-amber-hover)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(245, 158, 11, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'var(--color-amber)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}>
                            Ver Personais
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
