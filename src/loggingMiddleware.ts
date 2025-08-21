import { Request, Response, NextFunction } from 'express';

// Define a função do middleware com as tipagens corretas.
export const loggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Captura o método HTTP da requisição (GET, POST, etc.).
  const method = req.method;
  // Captura a URL da requisição.
  const url = req.originalUrl;
  // Cria um timestamp da data e hora atual.
  const timestamp = new Date().toISOString();

  // Exibe as informações no console.
  console.log(`[${timestamp}] - Método: ${method}, URL: ${url}`);

  // Chama a próxima função da cadeia de middlewares.
  next();
};
