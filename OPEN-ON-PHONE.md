# Why the portfolio doesn't open on your phone (and how to fix it)

## The reason

The portfolio is **a folder of files on your PC**, not a website yet.

Two separate problems:

**1. Your phone has no way to reach your PC's folder.** The link you have is a
path into Windows storage. A phone can only open things that have a web address
(`http://...`) or that are stored on the phone itself.

**2. Copying the folder to your phone won't work either.** When you tap
`index.html` from phone storage, the browser opens it as a `file://` page.
Mobile Chrome and Safari **refuse to let a `file://` page load its neighbour
files** for security reasons — so `data.js`, `main.js`, `styles.css` and the
photos in `assets/` never load. You get a blank or broken page.

This site is built from separate files on purpose (that's what makes it easy to
edit), so it must be **served over HTTP** — not opened as a file.

---

## Fix 1 — Put it online for real (recommended, permanent, free)

This is the actual answer. Once it's on GitHub Pages, it opens on **any** phone,
anywhere, and you can put the link on your résumé and LinkedIn.

1. Go to <https://github.com/new> and create a **public** repository named
   exactly:

   ```
   rudra5090.github.io
   ```

   The name must match your username exactly, including `.github.io`.

2. On the new repo page click **uploading an existing file**.

3. Drag in **everything** from this portfolio folder:

   - `index.html`
   - `case-yolo.html`
   - `case-car-price.html`
   - `404.html`
   - `styles.css`
   - `data.js`
   - `main.js`
   - `robots.txt`
   - `sitemap.xml`
   - `resume.pdf`
   - the whole **`assets`** folder (drag the folder itself so the photos keep
     their `assets/...` path — if the photos end up loose in the root, the
     images will break)

4. Click **Commit changes**.

5. Go to **Settings → Pages**. Under *Build and deployment* set
   **Source: Deploy from a branch**, branch **`main`**, folder **`/ (root)`**,
   then **Save**.

6. Wait about a minute, then open this on your phone:

   ```
   https://rudra5090.github.io/
   ```

That's it. It's live. Every future change = re-upload the changed file.

> Tip: you can do all six steps from your phone's browser too, if you'd rather.

---

## Fix 2 — See it on your phone right now over Wi-Fi (temporary)

Good for a quick look before you deploy. Both devices must be on the same Wi-Fi,
and it stops working the moment you close the window.

**Easy way:** double-click **`start-phone-preview.bat`** in this folder. It
prints the address to type into your phone. Leave the black window open while
you browse.

**Manual way:**

1. Open Command Prompt in this folder and run:

   ```
   python -m http.server 8000
   ```

2. In a second Command Prompt run `ipconfig` and find the line
   **IPv4 Address** — something like `192.168.1.7`.

3. On your phone (same Wi-Fi) open:

   ```
   http://192.168.1.7:8000
   ```

   using your own number.

**If the phone can't connect:** Windows Firewall is usually the cause. When the
firewall popup appears, allow Python on **Private networks**. Also make sure
your Wi-Fi is set to *Private*, not *Public*, and that the router doesn't have
"AP isolation" / "client isolation" turned on.

---

## Which should you do?

Do **Fix 1**. It takes about five minutes, it's free, it never expires, and it
gives you a link you can actually share. Fix 2 is only for previewing.
