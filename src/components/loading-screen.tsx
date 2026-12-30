import { Loader2 } from "lucide-react";

export function LoadingScreen({ message = "Chargement en cours…" }: { message?: string }) {
  return (
    <div role="status" className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background">
      <Loader2 className="h-10 w-10 animate-spin text-brand" aria-hidden="true" />
      <p className="text-lg font-medium text-foreground">{message}</p>
    </div>
  );
}
