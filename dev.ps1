# Script para iniciar el servidor de desarrollo
Write-Host "🚀 Iniciando Centro de Eventos..." -ForegroundColor Cyan
Write-Host ""

# Verificar si Python está instalado
$pythonInstalled = Get-Command python -ErrorAction SilentlyContinue

if ($pythonInstalled) {
    Write-Host "📡 Servidor iniciado en: http://localhost:8080" -ForegroundColor Green
    Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Yellow
    Write-Host ""
    python -m http.server 8080
} else {
    Write-Host "❌ Python no está instalado." -ForegroundColor Red
    Write-Host "Por favor, instala Python o abre index.html directamente en tu navegador." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Abriendo en el navegador..." -ForegroundColor Cyan
    Start-Process "index.html"
}
