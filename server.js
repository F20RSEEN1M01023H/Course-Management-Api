import express from 'express';
import connectDatabase from './config/db.js';
import routes from './routes/index.js';
import 'dotenv/config';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;
connectDatabase();

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});
