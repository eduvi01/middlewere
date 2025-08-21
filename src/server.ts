// Importa o Express e os tipos.
import express, { Request, Response, NextFunction } from 'express';
// Importa o middleware que você acabou de criar.
import { loggingMiddleware } from './loggingMiddleware';

// Cria a instância do aplicativo Express.
const app = express();
const port = 3000;

// Adiciona o middleware de logging no topo.
// Ele será executado para todas as requisições.
app.use(loggingMiddleware);

// Exemplo de uma rota simples.
app.get('/', (req: Request, res: Response) => {
  res.send('Olá, mundo!');
});

// Inicia o servidor.
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

// src/utils/AppError.ts
export class AppError extends Error {
    public statusCode: number;
  
    constructor(message: string, statusCode = 500) {
      super(message);
      this.statusCode = statusCode;
      Object.setPrototypeOf(this, AppError.prototype);
    }
  }

  
