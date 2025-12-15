
import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(helmet());
app.use(express.json());

let projects = [
  { id: "1", name: "Apollo", description: "Space mission control panel", favourite: false },
  { id: "2", name: "Hermes", description: "Internal messaging tool", favourite: true },
  { id: "3", name: "Zeus", description: "Permission mgmt service", favourite: false },
];

app.get("/projects", (req, res) => {
  res.json(projects);
});

app.post("/projects/:id/favourite", (req, res) => {
  const id = req.params.id;
  const project = projects.find(p => p.id === id);
  if (!project) return res.status(404).json({ error: "Not found" });

  project.favourite = !project.favourite;
  res.json(project);
});

app.listen(3001, () => console.log("API running on http://localhost:3001"));
