@echo off
cd /d %~dp0
python -m pip install -q pyinstaller flask oracledb
python patch_for_exe.py
python -m PyInstaller --onefile --noconfirm --name BDEN --add-data "web;web" app.py
echo.
echo Done. Your program is in the dist folder: dist\BDEN.exe
pause
