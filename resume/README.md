# Résumé

`resume.tex` is the source of the résumé on the site. It is the web copy, and this repo is public, so never add a phone number.

## Update it

1. Edit `resume.tex`.
2. Build it with **XeLaTeX** from the repo root. It needs the Noto Sans and FontAwesome 4 fonts and the `enumitem` and `hyperref` packages.

   ```bash
   xelatex -output-directory=/tmp resume/resume.tex
   cp /tmp/resume.pdf public/resume.pdf
   ```

   On Debian or Ubuntu, the packages are `texlive-xetex texlive-latex-extra texlive-fonts-recommended fonts-noto-core fonts-font-awesome`.
3. Check that it is still one page.
4. Rebuild the preview picture the site shows (needs `poppler` and `webp`):

   ```bash
   pdftoppm -r 200 -png -singlefile public/resume.pdf /tmp/resume-preview
   cwebp -q 85 /tmp/resume-preview.png -o public/resume-preview.webp
   ```
5. Set `resumeUpdated` in `src/data/content.ts` to the current month.
