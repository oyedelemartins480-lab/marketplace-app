export default function Loading({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8 text-gray-500">
      <div className="w-4 h-4 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
      <span>{label}</span>
    </div>
  );
}
