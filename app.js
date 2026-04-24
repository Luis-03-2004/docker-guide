const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <body style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; background-color: #f4f4f9; margin: 0;">
      <div style="text-align: center; padding: 50px; background: white; border-radius: 20px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); border-top: 5px solid #ff4d4d;">
        <h1 style="color: #333;"> AmoraDev rodando com Docker!</h1>
        <p style="color: #666; font-size: 1.2rem;">Olá, eu sou o <strong>Luis Felipe</strong> e este container está funcionando perfeitamente.</p>
        <div style="margin-top: 20px; font-size: 0.9rem; color: #aaa;">Ambiente Isolado • Performance • Consistência</div>
      </div>
    </body>
  `);
});

app.listen(port, () => {
  console.log("---------------------------------------------------");
  console.log("🐳 AMORADEV: Container iniciado com sucesso!");
  console.log(`📡 Aplicação disponível em http://localhost:8080`);
  console.log("---------------------------------------------------");
});