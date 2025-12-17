const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser = require('express').json;
const chatRoutes = require('./routes/chat');
const contactRoutes = require('./routes/contact');
const healthRoutes = require('./routes/health');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(bodyParser());

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, '..')));

app.use('/chat', chatRoutes);
app.use('/contact', contactRoutes);
app.use('/health', healthRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
app.listen(PORT, HOST, () => console.log(`Server listening on ${HOST}:${PORT}`));
