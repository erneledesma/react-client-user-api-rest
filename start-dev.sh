#!/bin/bash

# Script para iniciar frontend y backend en desarrollo

echo "🚀 Iniciando servidor de desarrollo completo..."
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instálalo desde https://nodejs.org/"
    exit 1
fi

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado. Por favor instala Node.js desde https://nodejs.org/"
    exit 1
fi

echo "📦 Instalando dependencias del frontend..."
npm install

echo ""
echo "📦 Instalando dependencias del backend..."
cd server
npm install
cd ..

echo ""
echo "🎯 Iniciando servidores..."
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3000"
echo ""
echo "Presiona Ctrl+C para detener ambos servidores"
echo ""

# Iniciar backend en background
cd server
npm run dev &
BACKEND_PID=$!
cd ..

# Esperar un poco para que el backend inicie
sleep 2

# Iniciar frontend
npm run dev &
FRONTEND_PID=$!

# Función para limpiar procesos al salir
cleanup() {
    echo ""
    echo "🛑 Deteniendo servidores..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Capturar Ctrl+C
trap cleanup SIGINT

# Esperar a que terminen los procesos
wait





