export default function TrackingIconGradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--brand-yellow-start)" />
        <stop offset="100%" stopColor="var(--brand-yellow-end)" />
      </linearGradient>
    </defs>
  );
}
