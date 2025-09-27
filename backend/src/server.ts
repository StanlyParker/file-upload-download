import app from "./app.js";
import dotenv from "dotenv";
import logger from "./logger.js";

dotenv.config();

const PORT: number = parseInt(process.env.PORT ?? "4000", 10);

app.listen(PORT, "0.0.0.0", () => {
  logger.info(`File API server listening on http://0.0.0.0:${PORT}`);
});
