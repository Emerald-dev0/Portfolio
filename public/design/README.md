# Design pieces go here

One WebP per piece, 1600px on the long edge, quality ~82. Then add one entry to
`designPieces` in `lib/design.ts`.

Until at least one entry exists, `/design` shows an empty wall and the nav link
stays hidden, so the page is never reachable while it is blank.

Wide pieces (16:9 posters) and tall pieces (portrait) both work: the wall is a
masonry column, so the mixed shapes are the point.
