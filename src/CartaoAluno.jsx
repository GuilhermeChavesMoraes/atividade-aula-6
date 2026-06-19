import { useState } from "react";

function CartaoAluno({ nome, curso, matricula, situacao, selecionado, onSelecionar }) {
  const [presencas, setPresencas] = useState(0);

  return (
    <div 
      onClick={onSelecionar}
      style={{ 
        backgroundColor: '#ffffff',
        border: selecionado ? '2px solid #00b4d8' : '1px solid #e2e8f0', 
        padding: '20px', 
        margin: '12px 0', 
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: selecionado ? '0 4px 12px rgba(0, 180, 216, 0.15)' : '0 2px 4px rgba(0,0,0,0.02)',
        transition: 'all 0.2s ease-in-out'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0b2545', fontSize: '18px' }}>{nome}</h3>
          <p style={{ margin: '4px 0', color: '#475569', fontSize: '14px' }}><strong>Curso:</strong> {curso}</p>
          <p style={{ margin: '4px 0', color: '#475569', fontSize: '14px' }}><strong>Matrícula:</strong> {matricula}</p>
          
          <span style={{
            display: 'inline-block',
            marginTop: '8px',
            padding: '3px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '600',
            backgroundColor: situacao === 'Ativo' ? '#e2f9df' : '#fde2e2',
            color: situacao === 'Ativo' ? '#1b5e20' : '#c62828'
          }}>
            {situacao}
          </span>
        </div>

        <div style={{ textAlign: 'right', minWidth: '140px' }}>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>Aulas Assistidas</span>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#134074', margin: '2px 0' }}>{presencas}</div>
          
          <div style={{ display: 'flex', gap: '5px', justifyContent: 'flex-end' }}>
            <button 
              onClick={(e) => {
                e.stopPropagation(); 
                if (presencas > 0) setPresencas(presencas - 1);
              }}
              style={{ 
                backgroundColor: 'transparent', 
                color: '#64748b', 
                border: '1px solid #cbd5e1', 
                padding: '6px 10px', 
                borderRadius: '4px', 
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              - Retirar
            </button>

            <button 
              onClick={(e) => {
                e.stopPropagation(); 
                setPresencas(presencas + 1);
              }}
              style={{ 
                backgroundColor: '#134074', 
                color: 'white', 
                border: 'none', 
                padding: '6px 12px', 
                borderRadius: '4px', 
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              Presença
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartaoAluno;