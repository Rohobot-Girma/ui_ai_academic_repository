@echo off
echo ========================================
echo Architecture Diagrams Export Tool
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [INFO] Node.js found
echo.

REM Check if mermaid-cli is installed
mmdc --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [INFO] Installing Mermaid CLI...
    call npm install -g @mermaid-js/mermaid-cli
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install Mermaid CLI
        pause
        exit /b 1
    )
)

echo [INFO] Creating output directory...
if not exist "exported-diagrams" mkdir exported-diagrams

echo.
echo [INFO] Exporting diagrams to PNG...
mmdc -i architecture-diagrams.md -o exported-diagrams\diagrams.png -f png
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] PNG exported!
) else (
    echo [ERROR] PNG export failed
)

echo.
echo [INFO] Exporting diagrams to PDF...
mmdc -i architecture-diagrams.md -o exported-diagrams\diagrams.pdf -f pdf
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] PDF exported!
) else (
    echo [ERROR] PDF export failed
)

echo.
echo [INFO] Exporting diagrams to SVG...
mmdc -i architecture-diagrams.md -o exported-diagrams\diagrams.svg -f svg
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] SVG exported!
) else (
    echo [ERROR] SVG export failed
)

echo.
echo ========================================
echo Export complete!
echo Files saved in: exported-diagrams\
echo ========================================
pause










