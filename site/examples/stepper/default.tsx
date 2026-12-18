import {
  Stepper,
  StepperDescription,
  StepperItem,
  StepperTitle,
} from "@galarap/ui";

export function StepperExample() {
  return (
    <Stepper aria-label="Checkout" className="w-full max-w-2xl">
      <StepperItem status="complete">
        <StepperTitle>Cart</StepperTitle>
        <StepperDescription>3 items.</StepperDescription>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Shipping</StepperTitle>
        <StepperDescription>Where it goes, and how fast.</StepperDescription>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Payment</StepperTitle>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Review</StepperTitle>
      </StepperItem>
    </Stepper>
  );
}
