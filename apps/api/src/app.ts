import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import healthRouter from "./routes/health";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.use(healthRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ ok: false });
});

export default app;
