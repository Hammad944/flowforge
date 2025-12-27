import "dotenv/config";
import express  from 'express';
import cors from 'cors';
import userRoutes from "./routes/user";
import projectRoutes  from "./routes/project";

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/user", userRoutes);
app.use("/api/project", projectRoutes);

app.get("/health", (_, res) => {
    res.json({
        status: "ok",
        service: "flowforge-api",
        date: new Date()
    })
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`)
});
