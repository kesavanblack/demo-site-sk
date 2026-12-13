@echo off
setlocal
cd /d "%~dp0"
git branch --show-current | findstr /x main >nul || goto failed
git remote get-url origin | findstr /i /x /l "https://github.com/kesavanblack/demo-site-sk.git" >nul || goto failed
git diff --cached --quiet || (echo Please review your existing staged changes first. & goto failed)
git ls-remote origin HEAD || goto failed
git add -- .github/workflows/pages.yml .gitignore README.md Start-SkyVaults.cmd Publish-SkyVaults.cmd check.cjs index.html package.json public/chair.svg scripts src vite.config.js || goto failed
for %%F in (.env.example requirements.txt backend/main.py backend/test_site.py) do (
  git ls-files --error-unmatch -- %%F >nul 2>nul && git add -u -- %%F
)
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Build frontend-only SkyVaults pages for demo-site-sk" || goto failed
)
git push origin main || goto failed
echo Push completed. Check the Publish SkyVaults run for deployment status.
echo https://github.com/kesavanblack/demo-site-sk/actions
pause
exit /b 0
:failed
echo Publishing stopped. Review the Git message above and confirm main and origin.
pause
exit /b 1
