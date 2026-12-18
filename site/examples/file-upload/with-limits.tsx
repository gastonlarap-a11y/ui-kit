import { FileUpload, type FileRejection } from "@galarap/ui";
import { useState } from "react";

const WHY = {
  type: "is not an image or a PDF",
  size: "is larger than 2 MB",
  count: "is one file too many",
};

export function FileUploadWithLimitsExample() {
  const [refused, setRefused] = useState<FileRejection[]>([]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <FileUpload
        name="receipts"
        multiple
        accept="image/*,.pdf"
        maxSize={2_000_000}
        invalid={refused.length > 0}
        description="Images or PDF, up to 2 MB each."
        onReject={setRefused}
        onValueChange={() => setRefused([])}
      >
        Drop your receipts, or click to browse
      </FileUpload>
      {/* Always in the page, so a screen reader hears a refusal when it is written. */}
      <div role="status" className="text-sm text-danger">
        {refused.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {refused.map(({ file, reason }) => (
              <li key={file.name}>
                {file.name} {WHY[reason]}.
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
