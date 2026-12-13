const express = require('express');
const path = require('path');
const fs = require('fs');
require('./config/database');
const routes = require('./routes/expenseRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use('/api/expenses', routes);
app.use('/api/categories', categoryRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
// Production: serve the built React app from the same server
const dist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
