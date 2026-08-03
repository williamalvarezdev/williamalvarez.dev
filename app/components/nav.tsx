import Link from 'next/link'

const navItems = {
  '/': {
    name: 'home',
    download: false,
  },
  '/cv/William_Alvarez_Solutions_Engineer_CV.pdf': {
    name: 'CV',
    download: true,
  },
}

export function Navbar() {
  return (
    <aside className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="relative flex flex-row items-start px-0 pb-0 tracking-tight md:overflow-auto md:scroll-pr-6"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            {Object.entries(navItems).map(
              ([path, { name, download }]) => {
                const className =
                  'transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex items-center relative py-1 px-2 m-1'

                if (download) {
                  return (
                    <a
                      key={path}
                      href={path}
                      download="William_Alvarez_Solutions_Engineer_CV.pdf"
                      className={className}
                    >
                      {name}
                    </a>
                  )
                }

                return (
                  <Link
                    key={path}
                    href={path}
                    className={className}
                  >
                    {name}
                  </Link>
                )
              }
            )}
          </div>
        </nav>
      </div>
    </aside>
  )
}