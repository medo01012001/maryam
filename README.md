# Happy Birthday, Maryam 💙

A small interactive birthday site (React + TypeScript + Tailwind + Framer Motion).

## Edit
- All the words: `src/config/content.ts`
- Photos and where each one appears: `src/config/photos.ts` (files in `public/photos/`)
- Original photos stay untouched in the parent folder.

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # writes dist/

`dist/` is the finished site. Opening `dist/index.html` straight from disk won't work
(browsers block JS modules on file://): serve it, or upload `dist/` to a host.
