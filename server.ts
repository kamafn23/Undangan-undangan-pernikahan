import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "data", "db.json");

// Middleware to parse JSON payloads
app.use(express.json());

// Ensure database file and folder exist
async function ensureDb() {
  try {
    await fs.mkdir(path.dirname(DB_FILE), { recursive: true });
    try {
      await fs.access(DB_FILE);
    } catch {
      const initialData = { rsvps: [], guestbook: [] };
      await fs.writeFile(DB_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      console.log("Database initialized successfully at:", DB_FILE);
    }
  } catch (err) {
    console.error("Failed to initialize database:", err);
  }
}

// Helper to read database
async function readDb() {
  try {
    await ensureDb();
    const data = await fs.readFile(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading database:", err);
    return { rsvps: [], guestbook: [] };
  }
}

// Helper to write database
async function writeDb(data: any) {
  try {
    await ensureDb();
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing database:", err);
  }
}

// API Routes
// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// 2. Get RSVPs
app.get("/api/rsvps", async (req, res) => {
  const db = await readDb();
  res.json(db.rsvps || []);
});

// 3. Post RSVP
app.post("/api/rsvps", async (req, res) => {
  try {
    const { name, status, guestsCount, message } = req.body;
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Nama harus diisi dan valid." });
    }
    if (!status || !["attending", "not_attending"].includes(status)) {
      return res.status(400).json({ error: "Status kehadiran tidak valid." });
    }
    
    const db = await readDb();
    const newRsvp = {
      id: "rsvp_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9),
      name: name.trim().substr(0, 100),
      status,
      guestsCount: status === "attending" ? Math.min(Math.max(Number(guestsCount) || 1, 1), 10) : 0,
      message: (message || "").trim().substr(0, 500),
      createdAt: new Date().toISOString(),
    };

    db.rsvps.push(newRsvp);
    await writeDb(db);
    res.status(201).json(newRsvp);
  } catch (error) {
    res.status(500).json({ error: "Gagal menyimpan RSVP." });
  }
});

// 4. Get Guestbook messages
app.get("/api/guestbook", async (req, res) => {
  const db = await readDb();
  // Sort by newest first
  const messages = (db.guestbook || []).sort(
    (a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json(messages);
});

// 5. Post Guestbook message
app.post("/api/guestbook", async (req, res) => {
  try {
    const { name, relationship, message } = req.body;
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Nama harus diisi." });
    }
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Pesan ucapan harus diisi." });
    }
    const validRelations = ["family", "friend", "colleague", "other"];
    const rel = validRelations.includes(relationship) ? relationship : "other";

    const db = await readDb();
    const newEntry = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9),
      name: name.trim().substr(0, 100),
      relationship: rel,
      message: message.trim().substr(0, 1000),
      createdAt: new Date().toISOString(),
    };

    db.guestbook.push(newEntry);
    await writeDb(db);
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(500).json({ error: "Gagal menyimpan ucapan." });
  }
});

async function main() {
  // Ensure database exists before server is active
  await ensureDb();

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Running in development mode with Vite middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Running in production mode, serving dist static files.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Error starting application:", err);
});
