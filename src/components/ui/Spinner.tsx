import { Loader2 } from 'lucide-react';

export function FullSpinner() {
  return (
    <div className="grid min-h-screen place-items-center bg-cream-50">
      <Loader2 className="animate-spin text-steak-600" size={36} />
    </div>
  );
}

export function Spinner({ size = 22 }: { size?: number }) {
  return <Loader2 className="animate-spin text-steak-600" size={size} />;
}
