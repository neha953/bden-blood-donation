@echo off
cd /d %~dp0
taskkill /f /im BDEN.exe >nul 2>&1
python -m pip install -q --upgrade pyinstaller flask oracledb cryptography
python patch_for_exe.py
python -m PyInstaller --onefile --noconfirm --name BDEN --add-data "web;web" --collect-all oracledb --collect-all cryptography app.py
echo.
echo Done. Your program is in the dist folder: dist\BDEN.exe
pause
