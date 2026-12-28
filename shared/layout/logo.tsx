export function Logo() {
  return (
    <picture>
      <source
        srcSet="/logo/stack-duel-white-horizontal.svg"
        media="(prefers-color-scheme: dark)"
      />
      <img
        src="/logo/stack-duel-black-horizontal.svg"
        alt="Stack Duel"
        width={126}
        height={28}
        className="h-6 w-auto sm:h-7"
      />
    </picture>
  );
}
