import express from "express";
import notesRoutes from "./routes/notes.routes.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

import cors from "cors";

app.use(cors());

// app.use(
//   cors({
//     origin: "https://yourfrontend.com"
//   })
// );

app.use(express.json());      // parse JSON body
app.use(logger);              // log requests
app.use("/notes", notesRoutes); // map /notes traffic
app.use(errorHandler);        // catch errors

export default app;