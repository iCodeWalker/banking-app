import { Loader2 } from "lucide-react";

export default function AuthLoading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="flex items-center gap-3">
        <Loader2 className="size-6 animate-spin text-bankGradient" />
        <p className="text-16 font-medium text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
