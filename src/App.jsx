import { useState } from "react";
import ListaAlunos from "./ListaAlunos";
import ContadorPresencas from "./ContadorPresencas"; 

const alunos = [
  { id: 1, nome: "Ana Silva", curso: "Sistemas de Informação", matricula: "2026001", situacao: "Ativo" },
  { id: 2, nome: "Bruno Costa", curso: "Ciência da Computação", matricula: "2026002", situacao: "Trancado" },
  { id: 3, nome: "Carlos Souza", curso: "Análise e Des. de Sistemas", matricula: "2026003", situacao: "Ativo" },
  { id: 4, nome: "Daniela Lima", curso: "Engenharia de Software", matricula: "2026004", situacao: "Ativo" },
  { id: 5, nome: "Eduardo Rocha", curso: "Redes de Computadores", matricula: "2026005", situacao: "Cancelado" }
];

function App() {
  const [filtroSituacao, setFiltroSituacao] = useState("todos");
  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");

  const alunosFiltrados = alunos.filter((aluno) => {
    const passaFiltroSituacao = filtroSituacao === "todos" || aluno.situacao === "Ativo";
    const passaBuscaTexto = aluno.nome.toLowerCase().includes(termoBusca.toLowerCase());
    return passaFiltroSituacao && passaBuscaTexto;
  });

  return (
    <div style={{ 
      fontFamily: '"Segoe UI", Roboto, sans-serif', 
      backgroundColor: '#f4f7f9', 
      minHeight: '100vh',
      padding: '0 0 40px 0'
    }}>
      <header style={{ 
        backgroundColor: '#0b2545', 
        color: '#ffffff', 
        padding: '20px 40px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>Portal Acadêmico</h1>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}>
        <section style={{ 
          backgroundColor: '#ffffff', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          marginBottom: '25px'
        }}>
          <ContadorPresencas />
          
          <div style={{ 
            display: 'flex', 
            gap: '15px', 
            flexWrap: 'wrap', 
            alignItems: 'center',
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e1e8ed'
          }}>
            <input 
              type="text" 
              placeholder="🔍 Buscar aluno por nome..." 
              value={termoBusca} 
              onChange={(e) => setTermoBusca(e.target.value)} 
              style={{
                padding: '10px 14px',
                flex: '1',
                minWidth: '250px',
                borderRadius: '6px',
                border: '1px solid #bcd4e6', 
                fontSize: '15px',
                outline: 'none',
                backgroundColor: '#f8fafc'
              }}
            />

            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => setFiltroSituacao("todos")}
                style={{ 
                  backgroundColor: filtroSituacao === "todos" ? "#134074" : "#eef4f8",
                  color: filtroSituacao === "todos" ? "#ffffff" : "#134074",
                  padding: '10px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Todos
              </button>
              <button 
                onClick={() => setFiltroSituacao("Ativo")}
                style={{ 
                  backgroundColor: filtroSituacao === "Ativo" ? "#134074" : "#eef4f8",
                  color: filtroSituacao === "Ativo" ? "#ffffff" : "#134074",
                  padding: '10px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Ativos
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ color: '#0b2545', fontSize: '20px', marginBottom: '15px' }}>Listagem de Estudantes</h2>
          <ListaAlunos 
            alunos={alunosFiltrados} 
            alunoSelecionadoId={alunoSelecionadoId}
            onSelecionarAluno={setAlunoSelecionadoId}
          />
        </section>
      </main>
    </div>
  );
}

export default App;