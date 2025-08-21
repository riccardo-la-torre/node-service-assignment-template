import express from 'express';
import cors from 'cors';

export const app = express();

app.use(express.json({ strict: false }));
app.use(cors());

app.get('/healthcheck', (req, res) => {
  res.type('json');
  res.json({ status: 'ok' });
});
