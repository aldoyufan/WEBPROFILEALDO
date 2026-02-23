const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Sajikan file statis dari folder saat ini
app.use(express.static(__dirname));

// Jalankan server
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`Web Profil berjalan di http://localhost:${PORT}`);
    console.log(`=========================================`);
});
