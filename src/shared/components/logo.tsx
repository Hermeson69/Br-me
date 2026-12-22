/** Logo oficial (assets/logo/brume-logo.svg) embutido, para a cor seguir o tema. */
const Logo = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 32 566 168"
    role="img"
    aria-label="Brûme"
    className={`block h-auto text-foreground transition-colors duration-300 ${className}`}
  >
    <g fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 43V150"/>
    <circle cx="50" cy="150" r="39"/>
    <path d="M124 189V144A33 33 0 0 1 157 111"/>
    </g>
    <g transform="translate(180)">
    <path d="M16 146Q31 138 46 146T84 146V150A34 34 0 0 1 16 150Z" className="fill-primary"/>
    <g fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 111V150A39 39 0 0 0 89 150V111"/>
    <path d="M3 73C23 73 27 43 50 43S77 73 97 73"/>
    </g>
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
    <path d="M313 189V143A32 32 0 0 1 377 143V189M377 143A32 32 0 0 1 441 143V189"/>
    <path d="M477 150H555A39 39 0 1 0 543.6 177.6"/>
    </g>
  </svg>
);

export default Logo;
