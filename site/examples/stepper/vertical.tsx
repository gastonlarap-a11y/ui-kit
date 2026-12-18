import {
  Button,
  Stepper,
  StepperDescription,
  StepperItem,
  StepperTitle,
} from "@galarap/ui";
import { useState } from "react";

const STEPS = [
  { title: "Create your workspace", detail: "A name and a plan." },
  { title: "Invite your team", detail: "By email, or with a link." },
  { title: "Connect a repository", detail: "So deploys follow your pushes." },
];

export function StepperVerticalExample() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Stepper aria-label="Set up your workspace" orientation="vertical">
        {STEPS.map((step, index) => (
          <StepperItem
            key={step.title}
            status={
              index < current
                ? "complete"
                : index === current
                  ? "current"
                  : "upcoming"
            }
          >
            <StepperTitle>{step.title}</StepperTitle>
            <StepperDescription>{step.detail}</StepperDescription>
          </StepperItem>
        ))}
      </Stepper>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          Back
        </Button>
        <Button
          disabled={current === STEPS.length}
          onClick={() => setCurrent(current + 1)}
        >
          {current >= STEPS.length - 1 ? "Finish" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
