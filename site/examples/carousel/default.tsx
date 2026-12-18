import {
  Card,
  CardContent,
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from "@galarap/ui";

const STORIES = [
  {
    quote: "We replaced three internal tools in a week.",
    who: "Ada Lovelace, Analytical Engines",
  },
  {
    quote: "The first kit our auditors had nothing to say about.",
    who: "Grace Hopper, Flow-Matic",
  },
  {
    quote: "It looks like ours, because every pixel of it can be restated.",
    who: "Margaret Hamilton, Apollo Software",
  },
];

export function CarouselExample() {
  return (
    <Carousel aria-label="Customer stories" className="w-full max-w-md">
      <CarouselViewport>
        {STORIES.map((story) => (
          <CarouselSlide key={story.who}>
            <Card className="h-full">
              <CardContent>
                <figure className="flex flex-col gap-3">
                  <blockquote className="text-lg">“{story.quote}”</blockquote>
                  <figcaption className="text-sm text-fg-muted">
                    {story.who}
                  </figcaption>
                </figure>
              </CardContent>
            </Card>
          </CarouselSlide>
        ))}
      </CarouselViewport>
      <div className="flex items-center justify-between">
        <CarouselPrevious />
        <CarouselDots />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
