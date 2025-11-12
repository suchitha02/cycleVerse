@echo off
echo Creating desktop shortcut for 2D Preview...

set "shortcut_name=🚴‍♂️ 2D Preview Launcher"
set "target_path=%~dp0start-2d-preview.bat"
set "desktop_path=%USERPROFILE%\Desktop"

REM Create VBS script to create shortcut
echo Set oWS = WScript.CreateObject("WScript.Shell") > "%temp%\CreateShortcut.vbs"
echo sLinkFile = "%desktop_path%\%shortcut_name%.lnk" >> "%temp%\CreateShortcut.vbs"
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> "%temp%\CreateShortcut.vbs"
echo oLink.TargetPath = "%target_path%" >> "%temp%\CreateShortcut.vbs"
echo oLink.WorkingDirectory = "%~dp0" >> "%temp%\CreateShortcut.vbs"
echo oLink.Description = "Quick launcher for 2D Bike Preview application" >> "%temp%\CreateShortcut.vbs"
echo oLink.Save >> "%temp%\CreateShortcut.vbs"

REM Execute VBS script
cscript "%temp%\CreateShortcut.vbs" > nul

REM Clean up
del "%temp%\CreateShortcut.vbs"

echo ✅ Desktop shortcut created successfully!
echo 💡 You can now double-click "🚴‍♂️ 2D Preview Launcher" on your desktop
echo.
pause