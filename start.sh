#!/bin/bash

# Script de Inicialização - Desafio Técnico

echo "🚀 Iniciando Dashboard Financeiro..."
echo ""

# Matar processos antigos
echo "🧹 Limpando processos antigos..."
lsof -ti:5173 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null

# Instalar dependências se necessário
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

# Iniciar servidor
echo "⚡ Iniciando Vite..."
echo ""
echo "✅ Quando aparecer 'Local: http://localhost:5173/', acesse:"
echo "   👉 http://localhost:5173/registro"
echo ""
echo "🔐 Dados de teste:"
echo "   - Nome: Test User"
echo "   - Email: teste@teste.com"
echo "   - Senha: 123456"
echo ""

npm run dev
