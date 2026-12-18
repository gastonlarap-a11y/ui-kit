import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from "@galarap/ui";

const TEMPLATES = [
  { name: "Dashboard", detail: "Numbers, a chart and a table." },
  { name: "CRUD list", detail: "Search, filter, edit and delete." },
  { name: "Settings", detail: "Sections of a long form." },
  { name: "Record detail", detail: "One customer, start to end." },
  { name: "Team and roles", detail: "Invite, change a role, remove." },
  { name: "Billing", detail: "Plans, usage and invoices." },
];

export function CarouselSeveralInViewExample() {
  return (
    <Carousel aria-label="Templates" className="w-full max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium">Start from a template</p>
        <div className="flex gap-2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </div>
      {/* Most of one card on a phone, so the next one shows there is more; three from
          `sm` up, where the two gaps come out of the width they share. */}
      <CarouselViewport className="gap-3">
        {TEMPLATES.map((template) => (
          <CarouselSlide
            key={template.name}
            className="basis-4/5 sm:basis-[calc((100%-1.5rem)/3)]"
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle level={3}>{template.name}</CardTitle>
                <CardDescription>{template.detail}</CardDescription>
              </CardHeader>
            </Card>
          </CarouselSlide>
        ))}
      </CarouselViewport>
    </Carousel>
  );
}
