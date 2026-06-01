import Image from "next/image";

export default function Home() {
  return (
    <div className="stack flex-1 items-center justify-center bg-renge-bg-muted dark:bg-renge-bg-inverse font-sans">
      <main className="stack flex-1 w-full max-w-3xl items-center justify-between py-renge-8 px-renge-6 sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="stack items-center gap-renge-4 text-center sm:items-start sm:text-left">
          <h1 className="max-w-renge-10 text-renge-xl leading-renge-4xl font-semibold tracking-tight text-renge-fg dark:text-renge-fg-inverse">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-renge-10 text-renge-base leading-renge-xs  text-renge-fg-subtle dark:text-renge-fg-muted">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-renge-base text-renge-fg dark:text-renge-fg-inverse"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-renge-base text-renge-fg dark:text-renge-fg-inverse"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="stack gap-renge-4 text-renge-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-renge-2 rounded-renge-full bg-renge-bg px-renge-5 text-renge-fg transition-colors hover:bg-renge-fg-subtle dark:hover:bg-renge-bg-subtle md:w-renge-9"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-renge-full border border-solid border-renge-border/.08 px-renge-4 transition-colors hover:border-transparent hover:bg-renge-border dark:border-renge-border dark:hover:bg-renge-bg-subtle md:w-renge-9"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
