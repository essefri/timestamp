import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

import { App, asset, cors, error, isNan } from 'bnjsx';
import { json } from 'bnjsx';
import { Router } from 'bnjsx';

const app = new App();
const router = new Router();

app.use(asset);
app.use(json);
app.use(error);
app.use(cors);

router.get('/api/:date?', async (req, res) => {
  let date;
  let param = req.params.date;

  if (param) {
    param = decodeURIComponent(param);
  }

  if (!param) date = new Date();
  else if (/^\d+$/.test(param)) date = new Date(Number(param));
  else date = new Date(param);

  if (date.toString() === 'Invalid Date') {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

app.namespace('/', router);
app.start();
