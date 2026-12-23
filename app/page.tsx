import { currentWork, formEndpoint, interests, intro, links, photos, projects, type Photo } from './content';

function Slot({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-dashed border-muted px-2 py-0.5 text-base text-muted">
      {children}
    </span>
  );
}

function PhotoFrame({ photo, number }: { photo: Photo; number: number }) {
  return (
    <li>
      <figure>
        {photo.file ? (
          // Static export: next/image adds nothing here except inline styles, which the CSP blocks.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/images/photos/${photo.file}`}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        ) : (
          <div className="relative border border-dashed border-muted bg-frame">
            <svg viewBox={`0 0 ${photo.width} ${photo.height}`} aria-hidden="true" className="block w-full" />
            <p className="absolute inset-0 flex items-center justify-center p-4 text-center text-muted">
              Add photo {number}
            </p>
          </div>
        )}
        {(photo.title || photo.detail) && (
          <figcaption className="mt-3 text-sm">
            {photo.title && <span className="block">{photo.title}</span>}
            {photo.detail && <span className="block text-muted">{photo.detail}</span>}
          </figcaption>
        )}
      </figure>
    </li>
  );
}

const field =
  'mt-2 block w-full border border-muted bg-transparent px-3 py-2.5 text-base disabled:border-dashed';

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-12">
      <nav aria-label="Main" className="-mx-2 flex flex-wrap justify-end py-6 md:py-8">
        {[
          ['Work', '#work'],
          ['Interests', '#interests'],
          ['Photographs', '#photographs'],
          ['Contact', '#contact'],
        ].map(([label, href]) => (
          <a key={href} href={href} className="flex min-h-11 items-center px-2 hover:underline sm:px-3">
            {label}
          </a>
        ))}
      </nav>

      <main id="main">
        <section
          aria-labelledby="name"
          className="grid gap-10 pt-8 pb-24 md:grid-cols-12 md:items-end md:pt-16 md:pb-36"
        >
          <div className="md:col-span-7">
            <h1 id="name" className="text-4xl font-light tracking-tight md:text-5xl">
              Dustin Niles
            </h1>
            <div className="mt-6 max-w-[34em] text-xl leading-relaxed font-light">
              {intro ? <p>{intro}</p> : <Slot>Add your intro: one or two sentences</Slot>}
            </div>
            <ul aria-label="Find me elsewhere" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
              {links.map(({ name, url }) => (
                <li key={name} className="flex min-h-11 items-center">
                  {url ? (
                    <a
                      href={url}
                      rel="me noopener noreferrer"
                      className="flex min-h-11 items-center underline decoration-rule underline-offset-4 hover:decoration-current"
                    >
                      {name}
                    </a>
                  ) : (
                    <Slot>Add {name} link</Slot>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first md:order-none md:col-span-4 md:col-start-9">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/headshot.jpg"
              alt="Dustin Niles, smiling, in glasses and a green T-shirt"
              width={960}
              height={960}
              className="h-auto w-40 md:w-full"
            />
          </div>
        </section>

        <section
          id="work"
          aria-labelledby="work-title"
          className="grid scroll-mt-12 gap-10 pb-24 md:grid-cols-12 md:pb-36"
        >
          <h2 id="work-title" className="text-2xl font-light md:col-span-4">
            Work
          </h2>
          <div className="md:col-span-8">
            <div className="max-w-[60ch]">
              {currentWork ? <p>{currentWork}</p> : <Slot>Add what you do now: role, organization, focus</Slot>}
            </div>
            <ul className="mt-10 border-b border-rule">
              {projects.map(({ name, text, year, url }, i) => (
                <li key={i} className="flex justify-between gap-6 border-t border-rule py-5">
                  <div className="max-w-[60ch]">
                    <h3 className="font-medium">
                      {!name && <Slot>Add project {i + 1}: name, one line, year, link</Slot>}
                      {name && !url && name}
                      {name && url && (
                        <a
                          href={url}
                          rel="noopener noreferrer"
                          className="underline decoration-rule underline-offset-4 hover:decoration-current"
                        >
                          {name}
                        </a>
                      )}
                    </h3>
                    {text && <p className="mt-1">{text}</p>}
                  </div>
                  {year && <p className="text-muted tabular-nums">{year}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="interests"
          aria-labelledby="interests-title"
          className="grid scroll-mt-12 gap-10 pb-24 md:grid-cols-12 md:pb-36"
        >
          <h2 id="interests-title" className="text-2xl font-light md:col-span-4">
            Interests
          </h2>
          <dl className="space-y-10 md:col-span-7">
            {interests.map(({ name, text }) => (
              <div key={name}>
                <dt className="font-medium">{name}</dt>
                <dd className="mt-2 max-w-[60ch]">
                  {text ?? <Slot>Add a sentence or two about {name.toLowerCase()}</Slot>}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="photographs" aria-labelledby="photographs-title" className="scroll-mt-12 pb-24 md:pb-36">
          <h2 id="photographs-title" className="mb-10 text-2xl font-light">
            Photographs
          </h2>
          <ul className="grid items-start gap-x-6 gap-y-12 sm:grid-cols-3">
            {photos.map((photo, i) => (
              <PhotoFrame key={i} photo={photo} number={i + 1} />
            ))}
          </ul>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="grid scroll-mt-12 gap-10 pb-32 md:grid-cols-12"
        >
          <h2 id="contact-title" className="text-2xl font-light md:col-span-4">
            Contact
          </h2>
          <div className="md:col-span-7">
            {!formEndpoint && (
              <p className="mb-8">
                <Slot>Add your Formspree address to turn this form on</Slot>
              </p>
            )}
            <form action={formEndpoint ?? undefined} method="POST" className="max-w-xl">
              <fieldset disabled={!formEndpoint} className="space-y-6">
                <legend className="sr-only">Send me a message</legend>
                <label className="block">
                  Name
                  <input type="text" name="name" autoComplete="name" required className={field} />
                </label>
                <label className="block">
                  Email
                  <input type="email" name="email" autoComplete="email" required className={field} />
                </label>
                <label className="block">
                  Message
                  <textarea name="message" rows={6} required className={field} />
                </label>
                {/* Spam trap: people never see this field, and Formspree drops anything that fills it in. */}
                <div hidden>
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
                </div>
                <button
                  type="submit"
                  className="min-h-11 bg-ink px-6 text-wall enabled:cursor-pointer enabled:hover:opacity-85 disabled:border disabled:border-dashed disabled:border-muted disabled:bg-transparent disabled:text-muted"
                >
                  Send message
                </button>
              </fieldset>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} Dustin Niles</p>
      </footer>
    </div>
  );
}
