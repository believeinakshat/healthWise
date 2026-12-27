/** The healthWise logo: a medical cross made of ribbons, with two strands crossing like the snakes on a healer's staff. */
export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" strokeWidth="6.5" strokeLinejoin="round" aria-hidden="true">
      <mask id="over" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <path fill="#fff" d="M0 0h64v64H0z" />
        <path stroke="#000" strokeWidth="11.5" d="M42 14v1c0 13-20 21-20 34v1" />
      </mask>
      <path stroke="var(--mark)" mask="url(#over)" d="M29 7a7 7 0 0 0-7 7v1c0 13 20 21 20 34v1a7 7 0 0 1-7 7M22 22h-9a7 7 0 0 0-7 7v6a7 7 0 0 0 7 7h9M42 22h9a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7h-9" />
      <path stroke="var(--logo)" d="M29 7h6a7 7 0 0 1 7 7v1c0 13-20 21-20 34v1a7 7 0 0 0 7 7h6" />
    </svg>
  );
}
