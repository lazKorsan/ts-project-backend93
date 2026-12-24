@echo off
title Playwright Komutları
color 0A

:menu
cls
echo ==================== PLAYWRIGHT KOMUTLARI ====================
echo.
echo 1. allure report paketi olustur (allure generate target/allure-results -o target/allure-report --clean)
echo 2. allure report ac ( allure open target/allure-report)
echo 0. Cikis
echo.
echo ================================================================
echo.

set /p secim="Seciminiz: "


if "%secim%"=="1" goto set-allure-package
if "%secim%"=="2" goto open-allure-report
if "%secim%"=="0" goto exit

echo Gecersiz secim!
pause
goto menu

:set-allure-package
echo.
echo Calistiriliyor: allure generate target/allure-results -o target/allure-report --clean
echo ------------------------------------------------
allure generate target/allure-results -o target/allure-report --clean
echo ------------------------------------------------
echo Komut tamamlandi!
pause
goto menu

:open-allure-report
echo.
echo Calistiriliyor: allure open target/allure-report
echo ------------------------------------------------
allure open target/allure-report
echo ------------------------------------------------
echo Komut tamamlandi!
pause
goto menu

:exit
echo Cikis yapiliyor...
timeout /t 1 >nul
exit