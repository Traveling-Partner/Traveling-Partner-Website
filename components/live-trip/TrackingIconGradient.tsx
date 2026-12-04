export default function TrackingIconGradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x2="0%" y2="100%">
        <stop offset="0%" stopColor="var(--brand-yellow-start)" />
        <stop offset="100%" stopColor="var(--brand-yellow-end)" />
      </linearGradient>
    </defs>
  );
}
