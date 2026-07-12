const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    status: "Başarılı",
    message: "Node.js sunucusu Back4app üzerinde çalışıyor!",
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda aktif.`);
});
