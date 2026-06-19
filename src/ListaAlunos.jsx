import CartaoAluno from "./CartaoAluno";

function ListaAlunos({ alunos, alunoSelecionadoId, onSelecionarAluno }) {
  if (alunos.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '30px', 
        backgroundColor: '#fff', 
        borderRadius: '8px',
        color: '#64748b',
        border: '1px dashed #cbd5e1'
      }}>
        Nenhum estudante corresponde aos filtros aplicados.
      </div>
    );
  }

  return (
    <div>
      {alunos.map((aluno) => (
        <CartaoAluno
          key={aluno.id}
          nome={aluno.nome}
          curso={aluno.curso}
          matricula={aluno.matricula}
          situacao={aluno.situacao}
          selecionado={aluno.id === alunoSelecionadoId}
          onSelecionar={() => onSelecionarAluno(aluno.id)}
        />
      ))}
    </div>
  );
}

export default ListaAlunos;