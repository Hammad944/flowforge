import { Router   } from "express";
import { Project, Task} from "@flowforge/shared";
import { triggerWorkflow } from "../n8n";
import { supabase } from "../db";

const router = Router();

const projects: Project[] = [];

const tasks: Task[] = [];
//create project
router.post("/", async (req, res) => {
    const { name, ownerId } = req.body;

    const { data, error } = await supabase
    .from("projects")
    .insert({name, owner_id: ownerId})
    .select()
    .single();

    if(error) return res.status(500).json(error);

  await triggerWorkflow("project-created", {
    projectId: data.id,
    userId: ownerId
  });

  
    res.json(data);
});

//list projects
router.get("/", async (_, res) =>  {
    const { data, error } = await supabase.from("projects").select("*");
    if(error) return res.status(500).json(error);
    res.json(data);
});

//Tasks CRUD
router.post("/:projectId/tasks", async (req, res) => {
    
    const { projectId } = req.params;
    const { title } = req.body;

    const { data, error } = await supabase
    .from("tasks")
    .insert({ project_id: projectId, title})
    .select()
    .single();

    if(error) return res.status(500).json(error);

    res.json(data);
});


router.get("/:projectId/tasks", async (req, res) => {
    const { projectId } = req.params;
    const { data , error } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id",projectId);
    
    if(error) return res.status(500).json(error);

    res.json(data);
});

router.patch("/tasks/:taskId", async (req, res) => {
    const { taskId } = req.params;
    const { completed } = req.body;

    const { data:task } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", taskId)
    .single();

    if(!task) return res.status(404).json({ error: "Task not found"});

    const { data, error } = await supabase
    .from("tasks")
    .update({ completed })
    .eq("id", taskId)
    .select()
    .single();

  if (task.completed !== completed) {
    await triggerWorkflow("task-status-changed", {
      taskId: data.id,
      projectId: data.project_id,
      completed: data.completed
    });
  }
    res.json(data);
});

export default router;