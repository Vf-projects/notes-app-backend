import app from "./app.js";
import { connectDB } from "./database/db.js";

const PORT = 5000;

const startServer = async () => {
  await connectDB();                  // connect to DB
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();