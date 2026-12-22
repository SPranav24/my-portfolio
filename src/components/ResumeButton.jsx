import { useState } from "react";
import { Download } from "lucide-react";
import { personal as profile } from "../data/personal";
import { btnPrimary, btnSecondary } from "../lib/classes";

export default function ResumeButton({ variant = "primary", className = "" }) {
  const [note, setNote] = useState("");
  const classes = variant === "secondary" ? btnSecondary : btnPrimary;

  async function downloadResume() {
    setNote("");
    try {
      const response = await fetch(profile.resumePath, { cache: "no-store" });
      const type = response.headers.get("content-type") || "";
      const buffer = await response.arrayBuffer();
      const signature = new TextDecoder().decode(buffer.slice(0, 5));
      const isPdf = response.ok && !type.includes("text/html") && signature === "%PDF-";

      if (!isPdf) {
        setNote("Resume not added yet. Save your PDF as public/resume.pdf, then refresh.");
        return;
      }

      const url = URL.createObjectURL(new Blob([buffer], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = profile.resumeFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setNote("Could not download the resume. Confirm that public/resume.pdf exists, then refresh.");
    }
  }

  return (
    <div className={className}>
      <button type="button" onClick={downloadResume} className={classes}>
        <Download className="size-4" aria-hidden="true" />
        Download Resume
      </button>
      {note ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
          <p
            role="status"
            className="pointer-events-auto max-w-md rounded-2xl border border-line bg-raised px-4 py-3 text-sm leading-relaxed text-ink shadow-2xl"
          >
            {note}
          </p>
        </div>
      ) : null}
    </div>
  );
}
