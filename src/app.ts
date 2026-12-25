import express, { type Express } from "express";

export class App {
  public readonly server: Express = express();

  constructor() {
    this.server.use(express.json());
    this.server.get("/api/health", (req, res) => {
      res.json({ status: "ok" });
    });
  }

  listen(port: number): void {
    this.server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}
