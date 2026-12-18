---
"@galarap/ui": minor
---

New: `Carousel`, with no dependency behind it. The scrolling is CSS scroll snap, so a
swipe, a trackpad and a wheel work as they do everywhere; `CarouselPrevious`,
`CarouselNext`, `CarouselDots` and the arrow keys, Home and End move the same scroll.

`Carousel`, `CarouselViewport` and `CarouselSlide` follow the WAI-ARIA carousel pattern:
the group and each slide say what they are (`aria-roledescription`), a slide is named
by its position ("2 of 5", or `slideLabel`), and a move is announced. A narrower
`CarouselSlide` shows several at once and the stops follow. It mirrors under
`dir="rtl"`, animates only without `prefers-reduced-motion`, and neither plays on its
own nor loops.

The behaviour is `useCarousel`, exported with `CarouselInstance` and
`UseCarouselOptions`, to build a carousel of your own markup on the same logic.
