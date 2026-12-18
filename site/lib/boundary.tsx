import { Alert, AlertDescription, AlertTitle } from "@galarap/ui";
import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  /** What failed, as a sentence in the reader's language. */
  title: string;
  /** That language, where the boundary sits inside content written in another. */
  lang?: string;
  children: ReactNode;
}

/**
 * Keeps one broken example or page from blanking the whole site, and says what broke
 * instead of leaving a hole. The error itself goes to the console, where the stack is.
 */
export class Boundary extends Component<Props, { message: string | null }> {
  override state = { message: null };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  override componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  override render() {
    if (this.state.message === null) return this.props.children;
    return (
      <Alert data-failed variant="danger" lang={this.props.lang}>
        <AlertTitle>{this.props.title}</AlertTitle>
        <AlertDescription>{this.state.message}</AlertDescription>
      </Alert>
    );
  }
}
