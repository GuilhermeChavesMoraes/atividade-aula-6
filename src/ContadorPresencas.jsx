import { useState } from "react";

function ContadorPresencas() {
  const [presencas, setPresencas] = useState(0);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px'
    }}>
      <div>
        <h3 style={{ margin: 0, color: '#134074', fontSize: '16px' }}>Painel Diário</h3>
        <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '22px', fontWeight: 'bold' }}>
          {presencas} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>presenças emitidas</span>
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => setPresencas(presencas + 1)} 
          style={{ 
            backgroundColor: '#00b4d8', 
            color: '#fff', 
            border: 'none', 
            padding: '8px 16px', 
            borderRadius: '6px', 
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          + Presença Geral
        </button>
        <button 
          onClick={() => setPresencas(0)}
          style={{ 
            backgroundColor: 'transparent', 
            color: '#94a3b8', 
            border: '1px solid #cbd5e1', 
            padding: '8px 12px', 
            borderRadius: '6px', 
            cursor: 'pointer'
          }}
        >
          Resetar
        </button>
      </div>
    </div>
  );
}

export default ContadorPresencas;