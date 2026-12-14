@echo off
title Mundo Aberto
cd /d "%~dp0"
echo.
echo  Mundo Aberto esta rodando em: http://localhost:8080
echo  Deixe esta janela aberta enquanto estuda. Para fechar, feche esta janela.
echo.
start "" http://localhost:8080
python -m http.server 8080 --bind 127.0.0.1 || py -m http.server 8080 --bind 127.0.0.1 || npx --yes serve -l 8080 .
pause
