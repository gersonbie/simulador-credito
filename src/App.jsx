import React, { useState } from 'react';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

const App = () => {
  const [rendimento, setRendimento] = useState('');
  const [montante, setMontante] = useState('');
  const [prazo, setPrazo] = useState(6);
  const [prestacao, setPrestacao] = useState(0);
  const [taxaEsforco, setTaxaEsforco] = useState(0);
  const [alerta, setAlerta] = useState('');

  const calcular = () => {
    const r = parseFloat(rendimento);
    const m = Math.min(parseFloat(montante), 2000000);
    const p = Math.min(parseInt(prazo), 60);
    const prest = m / p;
    const taxa = (prest / r) * 100;
    setPrestacao(prest.toFixed(2));
    setTaxaEsforco(taxa.toFixed(2));

    if ((r >= 140000 && taxa > 40) || (r < 140000 && taxa > 35)) {
      setAlerta('⚠️ A taxa de esforço ultrapassa o limite permitido.');
    } else {
      setAlerta('');
    }
  };

  const exportarPDF = () => {
    const pdf = new jsPDF();
    pdf.text('Simulação de Crédito', 20, 20);
    pdf.text(`Rendimento Mensal: ${rendimento} MZN`, 20, 40);
    pdf.text(`Montante Solicitado: ${montante} MZN`, 20, 50);
    pdf.text(`Prazo: ${prazo} meses`, 20, 60);
    pdf.text(`Prestação Mensal: ${prestacao} MZN`, 20, 70);
    pdf.text(`Taxa de Esforço: ${taxaEsforco}%`, 20, 80);
    pdf.save('simulacao.pdf');
  };

  const exportarExcel = () => {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([
      {
        'Rendimento Mensal (MZN)': rendimento,
        'Montante Solicitado (MZN)': montante,
        'Prazo (meses)': prazo,
        'Prestação Mensal (MZN)': prestacao,
        'Taxa de Esforço (%)': taxaEsforco,
      },
    ]);
    XLSX.utils.book_append_sheet(wb, ws, 'Simulação');
    XLSX.writeFile(wb, 'simulacao.xlsx');
  };

  return (
    <div className="container">
      <h1>Simulador de Crédito</h1>
      <label>Rendimento líquido mensal (MZN)</label>
      <input type="number" value={rendimento} onChange={e => setRendimento(e.target.value)} />

      <label>Montante solicitado (até 2.000.000 MZN)</label>
      <input type="number" value={montante} onChange={e => setMontante(e.target.value)} />

      <label>Prazo em meses (até 60)</label>
      <input type="number" value={prazo} onChange={e => setPrazo(e.target.value)} />

      <button onClick={calcular}>Calcular</button>

      <div className="resultado">
        <p><strong>Prestação Mensal:</strong> {prestacao} MZN</p>
        <p><strong>Taxa de Esforço:</strong> {taxaEsforco} %</p>
        {alerta && <p style={{ color: 'red' }}>{alerta}</p>}
        <p style={{ fontSize: '0.9em', marginTop: '1em' }}>
          Nota: A validação destas condições carece, todavia, da análise e aprovação do pedido de financiamento a apresentar pelo Cliente.
        </p>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <button onClick={exportarPDF}>Exportar PDF</button>
        <button onClick={exportarExcel}>Exportar Excel</button>
      </div>
    </div>
  );
};

export default App;