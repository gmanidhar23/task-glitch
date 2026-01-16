import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField
} from "@mui/material";
import { useEffect, useState } from "react";
import { Task, Priority, Status } from "../types";
import { calculateROI } from "../utils/logic";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task?: Task | null;
}

const priorities: Priority[] = ["High", "Medium", "Low"];
const statuses: Status[] = ["Todo", "In Progress", "Done"];

export default function TaskForm({ open, onClose, onSave, task }: Props) {
  const isEdit = Boolean(task);

  const [title, setTitle] = useState("");
  const [revenue, setRevenue] = useState<number>(0);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [priority, setPriority] = useState<Priority>("Medium");
  const [status, setStatus] = useState<Status>("Todo");
  const [notes, setNotes] = useState<string>("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setRevenue(task.revenue);
      setTimeTaken(task.timeTaken);
      setPriority(task.priority);
      setStatus(task.status);
      setNotes(task.notes ?? "");
    } else {
      resetForm();
    }
  }, [task, open]);

  const resetForm = () => {
    setTitle("");
    setRevenue(0);
    setTimeTaken(0);
    setPriority("Medium");
    setStatus("Todo");
    setNotes("");
  };

  const handleSave = () => {
    // ✅ Validation (Bug 5 fix)
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (!revenue || !timeTaken || timeTaken <= 0) {
      alert("Revenue and time taken must be valid, and time > 0");
      return;
    }

    const roi = calculateROI(revenue, timeTaken);

    const newTask: Task = {
      id: task?.id ?? crypto.randomUUID(),
      title: title.trim(),
      revenue,
      timeTaken,
      priority,
      status,
      notes: notes.trim() || undefined,
      createdAt: task?.createdAt ?? new Date().toISOString(), // ✅ FIX
      completedAt: status === "Done" ? new Date().toISOString() : undefined,
      roi: roi ?? 0
    };

    onSave(newTask);
    onClose();
    resetForm();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? "Edit Task" : "Add Task"}</DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />

        <TextField
          label="Revenue"
          type="number"
          value={revenue}
          onChange={(e) => setRevenue(Number(e.target.value))}
          fullWidth
        />

        <TextField
          label="Time Taken (hours)"
          type="number"
          value={timeTaken}
          onChange={(e) => setTimeTaken(Number(e.target.value))}
          fullWidth
        />

        <TextField
          select
          label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          fullWidth
        >
          {priorities.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          fullWidth
        >
          {statuses.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          multiline
          rows={3}
          fullWidth
        />

        {/* ROI Preview */}
        <TextField
          label="ROI"
          value={calculateROI(revenue, timeTaken) ?? "—"}
          InputProps={{ readOnly: true }}
          fullWidth
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {isEdit ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
