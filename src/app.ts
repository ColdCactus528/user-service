import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan("dev"));

  // Базовая проверка
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Удобный корневой ответ, чтобы не видеть 404 на /
  app.get("/", (_req, res) => {
    res.status(200).json({ service: "user-service", status: "ok" });
  });

  app.get("/.well-known/appspecific/com.chrome.devtools.json", (_req, res) => {
    res.type("application/json").status(204).end(); 
  });

  app.get("/favicon.ico", (_req, res) => res.status(204).end());

  app.use((_req, res) => {
    res.status(404).json({ message: "Not Found" });
  });

  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const code = err?.statusCode ?? 500;
    res.status(code).json({ message: err?.message ?? "Internal Server Error" });
  });

  return app;
}
