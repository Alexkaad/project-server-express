import { App } from "./app.js";
import * as process from "node:process";

class Main {
  public static start() {
    const port = Number(process.env.PORT) || 3000;
    new App().listen(port);
  }
}

Main.start();
