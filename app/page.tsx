import { links } from './content';
import { Logo } from './logos';

export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-svh max-w-4xl flex-col justify-center gap-10 px-6 py-16 sm:flex-row sm:items-center sm:gap-14 md:gap-20 md:px-12"
    >
      {/* Static export: next/image adds nothing here except inline styles, which the CSP blocks. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/headshot.jpg"
        alt="Dustin Niles, smiling, in glasses and a green T-shirt"
        width={960}
        height={960}
        className="h-auto w-44 shrink-0 sm:w-56 md:w-72"
      />
      <div>
        <h1 className="text-4xl font-light tracking-tight md:text-5xl">Dustin Niles</h1>
        <ul aria-label="Find me elsewhere" className="mt-5 -ml-2.5 flex flex-wrap gap-x-2">
          {links.map(
            ({ name, url }) =>
              url && (
                <li key={name}>
                  <a
                    href={url}
                    rel="me noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="flex size-11 items-center justify-center hover:text-muted"
                  >
                    <Logo platform={name} />
                  </a>
                </li>
              ),
          )}
        </ul>
      </div>
    </main>
  );
}
