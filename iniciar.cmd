@echo off
REM ============================================================
REM  Escorpioes em Cotia - inicia o servidor de desenvolvimento
REM
REM  O Node.js foi instalado de forma portatil em
REM  %LOCALAPPDATA%\nodejs-portable (nao precisou de admin).
REM  Este atalho ajusta o PATH e a cadeia de certificados
REM  corporativa apenas para esta janela.
REM
REM  Se voce instalar o Node.js normalmente depois, pode
REM  apagar este arquivo e usar "npm run dev" direto.
REM ============================================================

setlocal

set "NODE_DIR=%LOCALAPPDATA%\nodejs-portable\node-v22.11.0-win-x64"
set "CA_BUNDLE=%LOCALAPPDATA%\nodejs-portable\windows-ca-bundle.pem"

if exist "%NODE_DIR%\node.exe" (
  set "PATH=%NODE_DIR%;%PATH%"
)
if exist "%CA_BUNDLE%" (
  set "NODE_EXTRA_CA_CERTS=%CA_BUNDLE%"
)

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  [erro] Node.js nao encontrado.
  echo  Instale o Node.js 18 ou superior: https://nodejs.org
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo  Instalando dependencias...
  call npm install --no-fund --no-audit
  if errorlevel 1 (
    echo.
    echo  [erro] Falha ao instalar as dependencias.
    pause
    exit /b 1
  )
)

echo.
echo  Iniciando em http://localhost:5173
echo  Pressione Ctrl+C para parar.
echo.

call npm run dev

endlocal
