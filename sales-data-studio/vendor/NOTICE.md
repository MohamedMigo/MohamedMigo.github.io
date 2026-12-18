`read-xlsx.mjs` bundles `read-excel-file` 9.3.29 and `fflate` 0.8.4 for browser-local XLSX reading. Their MIT license notices are included here. No CDN is used.
Sources: <https://gitlab.com/catamphetamine/read-excel-file> and <https://github.com/101arrowz/fflate>.

To reproduce the bundle, run the following from the repository root (optional development step; runtime needs no npm install):

```sh
cd tools/xlsx-build
npm ci
npx --no-install esbuild entry.mjs --bundle --format=esm --platform=browser --target=es2022 --minify --outfile=../../vendor/read-xlsx.mjs
```
