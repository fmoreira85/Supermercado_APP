import { app } from "./app.js";
import { config } from "./config.js";

const server = app.listen(config.port, () => {
  console.log(`Backend running at http://localhost:${config.port}`);
});

server.on("error", (error) => {
  if (error?.code === "EADDRINUSE") {
    console.error(
      `Porta ${config.port} em uso. Encerre o processo atual ou defina outra porta com PORT=XXXX.`
    );
    process.exit(1);
  }

  if (error?.code === "EACCES") {
    console.error(
      `Sem permissao para iniciar o backend na porta ${config.port}. Tente outra porta com PORT=XXXX.`
    );
    process.exit(1);
  }

  console.error("Falha ao iniciar o backend:", error);
  process.exit(1);
});
