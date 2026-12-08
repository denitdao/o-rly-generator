// Read once per module load; the page is statically exported.
const CURRENT_YEAR = new Date().getFullYear();

const linkClass = "transition-colors hover:text-foreground";

/** Credits row at the bottom of the inspector. */
const OrlyFooter = () => (
  <footer className="mt-auto flex flex-wrap justify-between gap-2 pt-4 font-mono text-xs text-muted-foreground">
    <a
      href="https://github.com/denitdao/o-rly-generator"
      target="_blank"
      rel="noreferrer"
      className={linkClass}
    >
      GitHub
    </a>
    <span>
      © {CURRENT_YEAR}{" "}
      <a
        href="https://x.com/DChurchyn"
        target="_blank"
        rel="noreferrer"
        className={linkClass}
      >
        DenITDao
      </a>
    </span>
  </footer>
);

export default OrlyFooter;
