---
"@galarap/ui": minor
---

Two new components, with no dependency behind them.

`Stepper` shows where someone is in a process with a known number of steps. It is an
ordered list — `Stepper`, `StepperItem`, `StepperTitle`, `StepperDescription` — whose steps
number themselves, where `status` is `complete`, `current` or `upcoming`, the step in
progress carries `aria-current="step"` and a completed one says so in words.
`orientation="vertical"` stacks it.

`FileUpload` is a drop zone over a native file input, with the list of what was chosen
and a button to remove each file. `accept`, `maxSize` and `multiple` say what is taken —
a drop is not filtered by the browser, so the component refuses it — and `onReject`
reports what was refused and why. The input holds exactly the files listed, dropped ones
included, so a plain form post sends them under `name`.
