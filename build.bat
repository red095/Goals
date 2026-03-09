@echo off
echo Updating and Building Goals Roadmap...
cd app
copy /Y ..\goals.jsx src\App.jsx >nul
call npm run build
copy /Y dist\index.html ..\Roadmap.html >nul
echo.
echo Success! The Roadmap.html file has been updated.
echo You can double-click Roadmap.html to view your goals anytime.
pause
