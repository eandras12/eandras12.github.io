# András Eipl — `eandras12.github.io`

Zero-build statikus személyes oldal és kutatási PDF-archívum (**Field Notes / Editorial**, `EN / HU`, `Dark / Light`).

## 1. Helyi előnézet
```bash
cd /Users/eiplandras/mester/github_site
python3 -m http.server 8000
```
Nyisd meg: `http://localhost:8000/`

## 2. Élesítés GitHub Pages-en (`https://eandras12.github.io/`)
1. Hozz létre GitHubon egy új, **public** repót pontosan **`eandras12.github.io`** néven (README és `.gitignore` nélkül, üresen).
2. Futtasd a terminálban a `github_site` mappából:
```bash
cd /Users/eiplandras/mester/github_site
git init -b main
git add .
git commit -m "Initial launch: Field Notes & Systems portfolio"
git remote add origin https://github.com/eandras12/eandras12.github.io.git
git push -u origin main
```
3. 1–2 perc múlva a GitHub Pages automatikusan élesíti a **`https://eandras12.github.io/`** címen (Settings → Pages alatt ellenőrizhető: Source = `Deploy from a branch`, `main` / `/ (root)`).

## 3. Frissítés később
Ha új PDF-et vagy tartalmat adunk hozzá:
```bash
cd /Users/eiplandras/mester/github_site
git add .
git commit -m "Update content"
git push
```
