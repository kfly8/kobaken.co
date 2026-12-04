# BarefootJS island in an existing Mojolicious app

Demo for the Perl Advent Calendar 2026 (day 4) post. A plain Mojolicious::Lite
app renders a list with its own EP templates; one "read" toggle per entry is a
TSX component compiled by BarefootJS (0.42.0+) and placed with `bf->island(...)`.

```sh
npm install
cpanm --installdeps .
npm run build
perl app.pl daemon -l http://127.0.0.1:3002
```

## Slides

`slides/` is a [Peitho](https://peitho.gosu.ke/) deck for slide.community. Its
demo slide carries the HTML that `app.pl` renders and hydrates it in the
browser (the toggle's POST is answered locally, since no Perl server stands
behind the slide).

```sh
./slides/build.sh   # needs perl, npm, bun and peitho
# upload slides/dist/ to slide.community
```
