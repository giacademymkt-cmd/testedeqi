import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Importar handlers das APIs
import criarPagamentoPix from './api/criarPagamentoPix.js';
import statusPagamento from './api/statusPagamento.js';

// Wrapper para adaptar handlers serverless ao Express
const wrapHandler = (handler) => async (req, res) => {
  await handler(req, res);
};

// Rotas
app.post('/api/criarPagamentoPix', wrapHandler(criarPagamentoPix));
app.get('/api/statusPagamento', wrapHandler(statusPagamento));

app.listen(PORT, () => {
  console.log(`🚀 Servidor API rodando em http://localhost:${PORT}`);
});

