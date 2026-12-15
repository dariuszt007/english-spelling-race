# English Spelling Race 🏁

An English spelling game for the classroom: a race joined with a
6-digit PIN, Study Alone, 15 ready-made sets (459 words, EN + JP in
hiragana), tenses and sentence forms, listening dictation, and results
for the teacher. The interface is 日本語 / English only, with automatic
browser-language detection (any language other than ja/en → 日本語).

**Link for students: https://dariuszt007.github.io/english-spelling-race/**

## How to upload to GitHub Pages (step by step)

1. Go to https://github.com and click **+** (top right) →
   **New repository**.
2. In the **Repository name** field type exactly: `english-spelling-race`
   Select **Public** and click **Create repository**.
   (Do not tick “Add a README file” — you upload the README from the package.)
3. On the new repository page click **uploading an existing file**
   (or **Add file → Upload files**).
4. Unzip `english-spelling-race-github.zip` on your computer and drag
   **two things at once** into the GitHub window:
   the `README.md` file and the whole `docs/` folder
   (inside: `docs/index.html` and `docs/assets/` with the manifest and icons).
   Wait for the upload to finish, then click **Commit changes**.
5. Enable the page: in the repository click **Settings → Pages**.
   In the **Build and deployment** section set:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/docs`
   and click **Save**.
6. Wait 1–2 minutes. Your link is:
   **https://dariuszt007.github.io/english-spelling-race/**
   Open it on an iPhone to check that the page works.

## How to send the link to students

Send students the link https://dariuszt007.github.io/english-spelling-race/
(e.g. via Classroom or a QR code of that address). A student clicks
**レースに参加 / Join Race** and enters the 6-digit race PIN and a nickname,
or **ひとりで学ぶ / Study Alone** and, without logging in and without a PIN,
sees the list of public sets: the 15 ready-made sets
(小学校 / 中学校 / 英検 / TOEFL) and teacher sets marked in the Teacher Panel
as **Public / 公開 ON** (a new teacher set is private OFF by default).
Public teacher sets are read from the Firestore `publicSets` collection —
after connecting Firebase, upload the current `firestore.rules`
(Firestore Database → Rules → Publish), otherwise students see only
the 15 ready-made sets.
On iPhone: **Share → Add to Home Screen** — an icon named
**Spelling Race** appears and the page opens like an app,
without the browser bar.

## What is in the package

| File | Role |
|---|---|
| `README.md` | These instructions (visible on the repository page). |
| `docs/index.html` | The whole app — a static page, no server, no build step. |
| `docs/assets/manifest.json` | App manifest (name Spelling Race, icons). |
| `docs/assets/icon-180.png` | iPhone home-screen icon (180×180). |
| `docs/assets/icon-192.png`, `docs/assets/icon-512.png` | App icons (192×192, 512×512) and favicon. |
| `docs/assets/firebaseConfig.js` | Firebase keys. The GitHub version runs in FIREBASE mode only (no TEST panel, no test accounts); empty fields = Firebase status and key instructions only in the Teacher Panel (no Firebase note on the home screen), and after pasting the keys accounts and sets are saved in Firebase. |

All paths in `docs/` are relative, so the page works under
`/english-spelling-race/` on GitHub Pages.
