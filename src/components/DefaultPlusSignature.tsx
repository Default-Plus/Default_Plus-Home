export function DefaultPlusSignature({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      width="128"
      height="44"
      viewBox="0 0 152 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Default_Plus signature"
      className={className}
    >
      <path
        d="M18 37L24 11C35 11 43 17 40 26C37 34 26 37 18 37M44 30C51 30 56 26 55 23C54 20 48 22 46 28C45 33 50 37 58 34C66 31 74 12 78 9C75 18 70 36 67 45M64 25H79M83 36H114"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M130 17L128 35M120 26L139 25"
        stroke="#C8D4E6"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
