#!/bin/sh
# Builds the Peitho deck. The demo slide carries the HTML that the Perl app
# actually renders: the script starts app.pl, fetches "/", and pastes the
# list into layouts/demo.html, then bundles the hydration script.
set -eu
cd "$(dirname "$0")/.."

npm run build
npx vite build -c vite.slides.config.ts
bun build slides/.build/client/slide-mount.js --outfile slides/assets/slide-mount.js --format esm --minify

PORT=3013
perl app.pl daemon -l "http://127.0.0.1:$PORT" >/dev/null 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
for _ in 1 2 3 4 5 6 7 8 9 10; do
  curl -sf "http://127.0.0.1:$PORT/" >/dev/null && break
  sleep 0.5
done
curl -sf "http://127.0.0.1:$PORT/" | perl -0ne 'print $1 if m{(<ul class="entries">.*?</ul>)}s' > slides/.build/entries.html

perl -0pe '
  BEGIN { local $/; open my $fh, "<", "slides/.build/entries.html" or die; $ssr = <$fh> }
  s/\{\{SSR\}\}/$ssr/
' slides/layouts/demo.html.in > slides/layouts/demo.html

cd slides && peitho build

# Peitho writes a fixed <title>Peitho Deck</title> and no description; set
# both, since slide.community reads them from index.html as served.
TITLE='Perl meets TSX islands'
DESCRIPTION='A plain Mojolicious app keeps its EP templates and gains one TSX component, placed with a single bf->island line and hydrated in place.'
TITLE="$TITLE" DESCRIPTION="$DESCRIPTION" perl -0pi -e '
  my $esc = sub { my $s = shift; $s =~ s/&/&amp;/g; $s =~ s/</&lt;/g; $s =~ s/>/&gt;/g; $s =~ s/"/&quot;/g; $s };
  my ($t, $d) = map { $esc->($ENV{$_}) } qw(TITLE DESCRIPTION);
  s{<title>[^<]*</title>}{<title>$t</title>\n  <meta name="description" content="$d">} or die "no <title> in index.html\n";
' dist/index.html
