import { Code } from "@galarap/ui";

export function CodeInASentenceExample() {
  return (
    <p className="max-w-md text-sm text-fg">
      Run <Code>npm install @galarap/ui</Code>, import <Code>tokens.css</Code>{" "}
      after Tailwind, and the components are ready.
    </p>
  );
}
