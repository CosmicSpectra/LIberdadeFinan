const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Rota para calcular tempo até atingir objetivo financeiro
app.post('/calcular', (req, res) => {
    const { patrimonioAtual, rendaMensal, despesasMensais, taxaRetorno, objetivo } = req.body;

    if ([patrimonioAtual, rendaMensal, despesasMensais, taxaRetorno, objetivo].some(v => v === undefined)) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    const poupancaMensal = rendaMensal - despesasMensais;
    if (poupancaMensal <= 0) {
        return res.json({ mensagem: "Você precisa gastar menos do que ganha para atingir seu objetivo." });
    }

    let patrimonio = patrimonioAtual;
    let meses = 0;
    const taxaMensal = taxaRetorno / 12 / 100;

    while (patrimonio < objetivo) {
        patrimonio += poupancaMensal;
        patrimonio += patrimonio * taxaMensal;
        meses++;
        if (meses > 1000*12) break; // limite para evitar loop infinito
    }

    const anos = (meses / 12).toFixed(1);
    res.json({ meses, anos });
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
