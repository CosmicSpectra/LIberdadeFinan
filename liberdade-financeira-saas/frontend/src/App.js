import { useState } from 'react';

function App() {
  const [patrimonio, setPatrimonio] = useState('');
  const [renda, setRenda] = useState('');
  const [despesas, setDespesas] = useState('');
  const [taxa, setTaxa] = useState('');
  const [objetivo, setObjetivo] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = async (e) => {
    e.preventDefault();
    const res = await fetch('https://liberdade-financeira.onrender.com/calcular', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patrimonioAtual: Number(patrimonio),
        rendaMensal: Number(renda),
        despesasMensais: Number(despesas),
        taxaRetorno: Number(taxa),
        objetivo: Number(objetivo)
      })
    });
    const data = await res.json();
    setResultado(data.mensagem || `Você vai atingir R$${objetivo} em ${data.anos} anos (${data.meses} meses)`);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '400px', margin: 'auto' }}>
      <h1>Calculadora de Liberdade Financeira</h1>
      <form onSubmit={calcular}>
        <input type="number" placeholder="Patrimônio atual" value={patrimonio} onChange={e => setPatrimonio(e.target.value)} required /><br />
        <input type="number" placeholder="Renda mensal" value={renda} onChange={e => setRenda(e.target.value)} required /><br />
        <input type="number" placeholder="Despesas mensais" value={despesas} onChange={e => setDespesas(e.target.value)} required /><br />
        <input type="number" placeholder="Taxa de retorno anual (%)" value={taxa} onChange={e => setTaxa(e.target.value)} required /><br />
        <input type="number" placeholder="Objetivo financeiro (R$)" value={objetivo} onChange={e => setObjetivo(e.target.value)} required /><br />
        <button type="submit">Calcular</button>
      </form>
      <h2>{resultado}</h2>
    </div>
  );
}

export default App;
