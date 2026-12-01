import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from './routes/index.js';
dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
// React compiled frontend
const frontendPath = path.resolve(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));
// API routes
app.use('/api', routes);
// React fallback
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
    console.log(`FreeFlowEdge Server is live at Port: ${PORT}`);
});
