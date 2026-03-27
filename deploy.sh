#!/bin/bash

set -e

echo "🚀 Build e Deploy Local"

# Build da imagem Docker
echo "📦 Construindo imagem Docker..."
docker build -t digital-account-frontend:latest .

# Para containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down || true

# Inicia novo container
echo "🏃 Iniciando novo container..."
docker-compose up -d

echo "✅ Deploy concluído!"
echo "🌐 Aplicação disponível em: http://localhost"
