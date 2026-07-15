// Servidor estático mínimo para la web de Academia Jung-ui Taekwon-do.
// Railway inyecta PORT; en local usa 5000.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(express.static(PUBLIC_DIR));
app.get('*', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));

app.listen(PORT, () => console.log(`Academia Taekwon-do en http://localhost:${PORT}`));
