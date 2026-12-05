// Author's official personal emblem (not an institutional logo), served byte-for-byte from public/.
// The author's name stays as adjacent HTML text in the header, so the image is decorative here.
export function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <img
      src="/gabriel-emmi-official-mark.webp"
      alt=""
      width={128}
      height={128}
      decoding="async"
      className={`${className} aspect-square object-contain`}
    />
  );
}
