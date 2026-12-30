import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type Ref } from 'react'
import { studies, type Crop, type ImagePanel, type ProjectId } from './case-studies'
import { galleryCollections } from './gallery-collections'

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`
const media = (file: string) => `${import.meta.env.BASE_URL}portfolio/${file}`
const projects = [
  { id: 'ridgid-perch', name: 'RIDGID PERCH', subtitle: 'Professional Use Wet/Dry Vacuum', file: 'a7c5af55671a63ee', crop: [-50.12, 0, 150.04, 100.08] },
  { id: 'keelo', name: 'KEELO', subtitle: 'Multi-Faceted Children’s Furniture', file: '2f09e230ee7e60b6', crop: [-10.43, -0.03, 125.09, 100] },
  { id: 'rover', name: 'ROVER', subtitle: 'Dog-Walking Safety Device', file: '64829d0f3690cc14', crop: [-46.59, 0, 148.95, 100], tint: true },
  { id: 'rani', name: 'RANI', subtitle: 'Sustainable Indian-Inspired Footwear', file: '81fd6f9330f01114', crop: [-2.9, -0.1, 125.51, 100], tint: true },
] satisfies { id: ProjectId; name: string; subtitle: string; file: string; crop: Crop; tint?: boolean }[]

const galleries = {
  cad: {
    title: 'CAD Modeling & Rendering',
    intro: 'A collection of work from 2025 to present, primarily using Solidworks, Fusion, and Keyshot',
    grid: 'f321d51f94aba234.svg',
  },
  sketches: {
    title: 'Sketches',
    intro: <>Both digital and physical mediums,<br />for design and for fun</>,
    grid: '5ed4a1fed0af8b53.svg',
  },
} as const

const tabs = [['projects', 'PROJECTS'], ['cad', 'CAD/RENDERING'], ['sketches', 'SKETCHING']] as const
const shell = 'mx-auto w-[90%] max-w-[1236px] md:w-[85.833%]'
const titleStyle = 'font-display text-[clamp(54px,10.262vw,147.778px)] leading-[.823]'
const subhead = 'font-display-bold text-[36px] leading-none font-bold'
const shadow = 'shadow-[2px_6px_10px_1px_#00000040]'
type Project = typeof projects[number]
type Gallery = keyof typeof galleries

function cropStyle(crop?: Crop): CSSProperties | undefined {
  if (!crop) return
  const [left, top, width, height] = crop
  return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }
}

function Artwork({ file, alt, className, crop, lazy, fit = 'cover', style, video = false, bleed = false }: {
  file: string; alt: string; className?: string; crop?: Crop; lazy?: boolean; fit?: 'cover' | 'contain'; style?: CSSProperties; video?: boolean; bleed?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const manuallyPaused = useRef(false)
  const src = media(`${file}.webp`)
  const position = crop ? 'absolute max-w-none' : `absolute inset-0 size-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`
  useEffect(() => {
    const target = frame.current
    const clip = player.current
    if (!target || !clip || !video || videoFailed || !('IntersectionObserver' in window)) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    const syncPlayback = () => {
      if (!inView || reducedMotion.matches || document.hidden) clip.pause()
      else if (!manuallyPaused.current && clip.paused) {
        // A browser autoplay restriction should leave manual playback available.
        void clip.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.01
      syncPlayback()
    }, { threshold: 0.01 })
    observer.observe(target)
    reducedMotion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      clip.pause()
    }
  }, [file, video, videoFailed])

  return (
    <div ref={frame} className={`relative ${bleed ? '' : 'overflow-hidden bg-white'} ${className ?? ''}`} style={style}>
      {failed ? <span className="absolute inset-0 grid place-items-center bg-[#eee] px-3 text-center text-sm text-[#555]">Image unavailable: {alt}</span> :
        <img src={src} alt={alt} loading={lazy ? 'lazy' : 'eager'} decoding="async" onError={() => setFailed(true)}
          className={position} style={cropStyle(crop)} />}
      {video && !videoFailed && <>
        <video ref={player} src={media(`${file}.mp4`)} preload="none" muted loop playsInline aria-hidden="true"
          className={`${position} ${started ? '' : 'opacity-0'}`} style={cropStyle(crop)}
          onPlaying={() => { setStarted(true); setPlaying(true) }} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setVideoFailed(true) }} />
        <button type="button" aria-label={`${playing ? 'Pause' : 'Play'}: ${alt}`}
          className="absolute bottom-2 left-1/2 min-h-11 min-w-11 -translate-x-1/2 cursor-pointer rounded-full bg-white px-3 text-sm text-black shadow-md"
          onClick={() => {
            const clip = player.current
            if (!clip) return
            manuallyPaused.current = playing
            if (playing) clip.pause()
            else void clip.play().catch(() => {})
          }}>{playing ? 'Pause' : 'Play'}</button>
      </>}
      {videoFailed && <span role="status" className="absolute bottom-2 left-2 bg-white px-2 py-1 text-sm">Video unavailable</span>}
    </div>
  )
}

const listingGlows = [
  { file: '69835d1aee7bf286.svg', left: 1440, top: 576.427063, animation: 'motion-safe:animate-[glow-ellipse-4_10s_linear_1ms_infinite_both]' },
  { file: 'e542be0470726e3c.svg', left: 411.296356, top: 797.697876, animation: 'motion-safe:animate-[glow-ellipse-5_10s_linear_1ms_infinite_both]' },
] as const

function Backdrop({ detail, gallery, paused }: { detail?: ProjectId; gallery: Gallery | null; paused: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const element = frame.current!
    const resize = () => setScale(element.clientWidth / 1440)
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={frame} aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] overflow-hidden">
      <div className="absolute top-0 left-0 h-[3357px] w-[1440px] origin-top-left" style={{ transform: `scale(${scale})` }}>
        {detail ? <>
          <img src={media(studies[detail].glows[0])} alt="" className="absolute top-[-380px] left-[780px] max-w-none" />
          <img src={media(studies[detail].glows[1])} alt="" className="absolute top-[600px] left-[-520px] max-w-none" />
        </> : listingGlows.map(({ file, left, top, animation }) => (
          <div key={file} className={`absolute ${animation} motion-reduce:hidden`} style={{ left, top, animationPlayState: paused ? 'paused' : 'running' }}>
            <div className="absolute origin-top-left" style={{ transform: 'matrix(-0.931153, 0.364628, -0.364813, -0.931081, 0, 0)' }}>
              <img src={asset(file)} alt="" className="absolute -top-[300px] -left-[300px] max-w-none" />
            </div>
          </div>
        ))}
        {!detail && <img src={asset('c170b9ba2d8907d7.svg')} alt="" className="absolute -top-[308.45px] -left-[318.38px] hidden max-w-none motion-reduce:block" />}
        {!detail && <img src={asset(gallery ? galleries[gallery].grid : '10fff5c64b01379e.svg')} alt="" className="absolute top-0 left-0 max-w-none" />}
      </div>
      {detail && <div className="absolute inset-x-0 top-0 grid grid-cols-4 border-r border-black/5" style={{ height: 3085 * scale }}>{[0, 1, 2, 3].map((column) => <div key={column} className="border-l border-black/5" />)}</div>}
    </div>
  )
}

function Header({ page, headerRef }: { page: string; headerRef: Ref<HTMLElement> }) {
  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-[#4b5563]/40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/75 backdrop-blur-[3px] supports-backdrop-filter:bg-white/48" />
      <div aria-hidden="true" className="header-edge-refraction pointer-events-none absolute inset-0" />
      <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
        <defs>
          <filter id="portfolio-header-refraction" x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.025" numOctaves={1} seed={12} result="refraction" />
            <feDisplacementMap in="SourceGraphic" in2="refraction" scale={14} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="relative mx-auto flex w-[90%] max-w-[1440px] flex-wrap items-center justify-between gap-x-5 md:min-h-[86px] md:w-[89.444%] xl:grid xl:w-full xl:grid-cols-[62.5%_minmax(0,1fr)] xl:gap-x-0">
        <a href="#home" className="inline-flex min-h-11 items-center whitespace-nowrap text-sm hover:underline md:translate-y-0.5 md:text-[18px] md:leading-[.823] xl:ml-[min(5.278vw,76px)] xl:justify-self-start">ESHA PATEL</a>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-x-4 md:translate-y-1 md:gap-x-[clamp(20px,3.33vw,48px)]">
          {tabs.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={page === id ? (id === 'projects' ? 'location' : 'page') : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm hover:underline md:text-[18px] md:leading-normal ${id === 'cad' ? 'xl:min-w-[147px]' : ''}`}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Rule({ variant = 'intro' }: { variant?: 'intro' | 'kicker' | 'solid' }) {
  return variant === 'solid' ? <span aria-hidden="true" className="block h-[3px] w-[39px] shrink-0 bg-black" /> :
    <img alt="" src={asset(variant === 'kicker' ? '71decba54354934a.svg' : 'ae08775dbb6cb1ae.svg')} className="block shrink-0 max-w-none" />
}

function Intro({ children, detail = false, compact = false }: { children: ReactNode; detail?: boolean; compact?: boolean }) {
  return <div className={`max-w-[486px] text-[clamp(18px,1.667vw,24px)] leading-[1.375] ${compact ? 'font-sans font-light md:leading-none' : ''}`}>
    <Rule variant={detail ? 'solid' : 'intro'} />
    <div className={detail ? 'mt-5' : 'mt-3.5'}>{children}</div>
  </div>
}

function Credit({ listing = false, controls, gallery }: { listing?: boolean; controls?: ReactNode; gallery?: Gallery }) {
  return (
    <footer className={`relative grid place-items-center border-t border-[#4b5563] px-4 text-center text-[16px] ${gallery ? `font-manrope ${gallery === 'cad' ? 'min-h-[109px]' : 'min-h-[113px]'}` : listing ? 'min-h-[92px] font-manrope' : 'min-h-[84px]'}`}>
      <p>ESHA PATEL</p>
      {controls}
    </footer>
  )
}

function GlowControl({ paused, onToggle, inFooter = false }: { paused: boolean; onToggle: () => void; inFooter?: boolean }) {
  return <button type="button" onClick={onToggle}
    className={`hidden min-h-11 cursor-pointer items-center rounded-full border border-[#4b5563] bg-white px-4 font-sans text-sm whitespace-nowrap text-black hover:bg-[#eee] motion-safe:inline-flex ${inFooter ? 'mb-3 sm:absolute sm:right-4 sm:mb-0' : 'fixed right-4 bottom-4 z-10'}`}>
    {paused ? 'Resume background motion' : 'Pause background motion'}
  </button>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="relative min-w-0">
    <a href={`#${project.id}`} className={`group/project block hover:[&_h2]:underline md:p-[min(.6944vw,10px)] ${project.tint ? 'md:bg-white/30' : 'rounded-[2px] md:backdrop-blur-[2px]'}`}>
      <Artwork file={project.file} alt="" crop={project.crop} className={`aspect-[588/492] ${shadow} motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:scale-[1.035] motion-safe:group-focus-visible/project:scale-[1.035]`} />
      <h2 className="mt-6 font-display-bold text-[40px] leading-[.823] font-bold">{project.name}</h2>
      <p className="mt-2 text-[16px] leading-tight md:leading-[.823]">{project.subtitle}</p>
    </a>
  </article>
}

function Projects({ glowControl }: { glowControl: ReactNode }) {
  return <>
    <main id="content" tabIndex={-1} className="relative pb-16 outline-none md:pb-[min(8.96vw,129px)]">
      <section className="mx-auto grid w-[90%] max-w-[1288px] gap-8 pt-16 md:w-[89.444%] md:grid-cols-[59.3168%_minmax(0,1fr)] md:items-end md:gap-0 md:pt-[min(9.305vw,134px)]">
        <div>
          <p className="mb-5 flex items-center gap-4 text-[18px] leading-5 md:ml-[10px]"><Rule variant="kicker" />Creating with purpose</p>
          <h1 className={titleStyle}>I’m Esha</h1>
        </div>
        <Intro compact>I’m an Industrial Design student at Georgia Tech, trying to make the world a better place through design.</Intro>
      </section>
      <section id="projects-grid" tabIndex={-1} aria-label="Projects" className="mx-auto mt-16 w-[90%] max-w-[1256px] scroll-mt-8 outline-none md:mt-[min(14.792vw,213px)] md:w-[87.22%]">
        <div className="grid gap-y-11 sm:grid-cols-2 sm:gap-x-[3.185%] md:gap-y-[min(3.0556vw,44px)]">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
    </main>
    <Credit listing controls={glowControl} />
  </>
}

function Loader({ onFinish, explicit }: { onFinish: () => void; explicit: boolean }) {
  const [welcome, setWelcome] = useState(false)
  const skip = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const settle = () => { if (motion.matches) onFinish() }
    if (motion.matches) {
      onFinish()
      return
    }
    const greeting = window.setTimeout(() => setWelcome(true), 3000)
    const reveal = window.setTimeout(onFinish, 4100)
    motion.addEventListener('change', settle)
    return () => {
      window.clearTimeout(greeting)
      window.clearTimeout(reveal)
      motion.removeEventListener('change', settle)
    }
  }, [onFinish])
  useLayoutEffect(() => {
    if (explicit) skip.current?.focus()
  }, [explicit])
  return (
    <div role="region" aria-label="Portfolio introduction" className="fixed inset-0 z-50 grid place-items-center bg-[#111] text-[#f9fafb]">
      <div key={welcome ? 'welcome' : 'hi'} className="text-center motion-safe:animate-[page-in_.3s_ease-out]">
        {welcome ? <>
          <Artwork file="c21d89eea79250af" alt="" className="mx-auto mb-3 aspect-[256/229] w-[min(42vw,256px)] rounded-[50%] bg-transparent" />
          <p className="font-['Vollkorn',Georgia,serif] text-[clamp(32px,8vw,108px)] leading-[.9] font-medium">You are welcome</p>
        </> : <p className="font-display text-[clamp(140px,28vw,268px)] leading-[.823]">Hi</p>}
      </div>
      <button ref={skip} type="button" onClick={onFinish} className="absolute right-5 bottom-5 min-h-11 cursor-pointer border border-current px-4 text-sm">Skip intro</button>
    </div>
  )
}

function GalleryPage({ page, glowControl }: { page: Gallery; glowControl: ReactNode }) {
  const { title, intro } = galleries[page]
  const sketchSectionSpacing = ['', 'md:mt-[min(2.92vw,42px)]', 'md:mt-[min(6.1vw,88px)]', 'md:mt-[min(6.88vw,99px)]']
  return <>
    <main id="content" tabIndex={-1} className={`${shell} relative outline-none ${page === 'cad' ? 'pb-16 md:pb-[min(5.9vw,85px)]' : 'pb-10 md:pb-[min(5.21vw,75px)]'}`}>
      <section className={`grid gap-8 pt-10 md:items-end md:gap-0 md:pt-[min(3vw,43px)] ${page === 'cad' ? 'md:grid-cols-[62.5%_minmax(0,1fr)]' : 'md:grid-cols-[59.8%_minmax(0,1fr)]'}`}>
        <h1 className={`${titleStyle} md:whitespace-nowrap`}>
          {page === 'cad' ? <>CAD Modeling<br />&amp; Rendering</> : title}
        </h1>
        <Intro compact>{intro}</Intro>
      </section>
      <div className={`grid ${page === 'cad' ? 'mt-16 gap-14 md:mt-[min(23vw,331px)] md:gap-[min(6.15vw,89px)]' : 'mt-12 gap-10 md:mt-[min(31.4vw,452px)] md:gap-0'}`}>
        {galleryCollections[page].map(({ title: collection, year, rows }, index) => (
          <section key={collection} className={page === 'sketches' ? sketchSectionSpacing[index] : undefined} aria-labelledby={`${page}-collection-${index}`}>
            <header className="mb-4 font-sans text-[clamp(18px,1.667vw,24px)] leading-tight font-light md:mb-5">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id={`${page}-collection-${index}`}>{collection}</h2>
                <p className="ml-auto shrink-0">{year}</p>
              </div>
              <Rule />
            </header>
            <div className="grid gap-[clamp(14px,1.5vw,22px)]">
              {rows.map(([height, images], rowIndex) => {
                const widths = images.map(([, , width]) => width ?? (images.length === 3 ? 398 : images.length === 2 ? 608 : 1236))
                return (
                  <div key={images[0][0]} className="grid grid-cols-1 gap-[clamp(14px,1.5vw,22px)] sm:[grid-template-columns:var(--gallery-columns)]"
                    style={{ '--gallery-columns': widths.map((width) => `minmax(0,${width}fr)`).join(' ') } as CSSProperties}>
                    {images.map(([file, alt], imageIndex) => {
                      const width = widths[imageIndex]
                      // Figma exports include a shadow outside the artwork’s visible bounds.
                      const crop: Crop = [-800 / width, -400 / height, 100 + 2000 / width, 100 + 2050 / height]
                      return <Artwork key={file} file={file} alt={alt} crop={crop} bleed lazy={images.length > 1 && (index !== 0 || rowIndex !== 0)}
                        style={{ aspectRatio: `${width} / ${height}` }} />
                    })}
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
    <Credit gallery={page} controls={glowControl} />
  </>
}

function CaseStudy({ project }: { project: Project }) {
  const { hero, kicker, intro, facts, sections, panels, next, preview } = studies[project.id]
  const nextName = projects.find((item) => item.id === next)!.name
  return <>
    <main id="content" tabIndex={-1} className={`${shell} relative grid gap-[clamp(36px,4.514vw,65px)] pt-[clamp(36px,4.93vw,71px)] pb-[clamp(56px,4.65vw,67px)] outline-none`}>
      <section className="grid items-end gap-8 md:grid-cols-[686fr_486fr] md:gap-[5.18%]">
        <div>
          <p className="mb-4 flex items-center gap-4 text-[18px]"><Rule variant="solid" />{kicker ?? project.subtitle}</p>
          <h1 className="font-display text-[clamp(52px,10.278vw,148px)] leading-[.946]">{project.name}</h1>
        </div>
        <Intro detail>{intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</Intro>
      </section>
      <Artwork {...hero} className={shadow} style={{ aspectRatio: `1236 / ${hero.height}` }} />
      <dl className="grid grid-cols-2 gap-5 border-y border-black/10 py-7 text-[18px] md:grid-cols-[258fr_340fr_340fr_218fr]">
        {facts.map(([label, value]) => <div key={label}>
          <dt className="mb-1 font-body-bold font-bold">{label}</dt><dd>{value}</dd>
        </div>)}
      </dl>
      {sections.length > 0 && <div className="grid gap-8 md:grid-cols-2 md:gap-[5.18%]">
        {sections.map(([heading, ...copy]) => <section key={heading}>
          <h2 className={subhead}>{heading}</h2>
          <div className="mt-4 text-[18px] leading-[29px]">{copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>)}
      </div>}
      <section aria-label={`${project.name} design process`}>
        {panels.map((panel) => 'images' in panel ? (
          <div key={panel.images[0].file} className={`grid gap-3 ${panel.edgeToEdge ? 'py-[0.971%]' : 'p-[1%]'} ${panel.columns === 4 ? 'grid-cols-2 sm:grid-cols-4' : panel.columns === 3 ? 'grid-cols-3' : panel.columns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {panel.images.map((item) => <Artwork key={item.file} {...item} lazy className={shadow} style={{
              aspectRatio: `${(1236 - (panel.columns - 1) * 12) / panel.columns} / ${(panel.height - 24) / Math.ceil(panel.images.length / panel.columns)}`,
            }} />)}
          </div>
        ) : <Artwork key={panel.file} {...panel} lazy fit={panel.fit ?? 'contain'} style={{ aspectRatio: `1236 / ${panel.height}` }} />)}
      </section>
      <nav aria-label="Next project" className="grid gap-5 border-t border-black pt-6 md:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <span className="text-[18px]">Next project</span>
          <a href={`#${next}`} className={`${subhead} inline-flex min-h-11 items-center hover:underline`}>{nextName} →</a>
        </div>
        <a href={`#${next}`} aria-label={`Next project: ${nextName}`} className="ml-auto block w-full max-w-[547px] md:w-[44.26%]">
          <Artwork {...preview} lazy fit={preview.fit ?? 'contain'} className={shadow} style={{ aspectRatio: '547 / 367' }} />
        </a>
      </nav>
    </main>
    <Credit />
  </>
}

const readPage = () => window.location.hash.slice(1)
type Route = { page: string; restore?: number; initial?: boolean; inPage?: boolean }

export default function App() {
  const [route, setRoute] = useState<Route>(() => ({ page: readPage(), initial: true }))
  const { page } = route
  const mounted = useRef(false)
  const header = useRef<HTMLElement>(null)
  const project = projects.find((item) => item.id === page)
  const gallery = page === 'cad' || page === 'sketches' ? page : null
  const view = project?.id ?? gallery ?? 'home'
  const [glowPaused, setGlowPaused] = useState(false)
  const [showIntro, setShowIntro] = useState(() => !readPage() && window.matchMedia('(max-width: 767px) and (prefers-reduced-motion: no-preference)').matches)
  const introVisible = page === 'loader' || (showIntro && !page)
  const entry = useRef<number>(0)
  const nextEntry = useRef(0)
  const positions = useRef(new Map<number, number>())

  useEffect(() => {
    const original = history.scrollRestoration
    history.scrollRestoration = 'manual'
    history.replaceState({ ...history.state, portfolioEntry: entry.current }, '')
    const readLocation = () => {
      const destination = history.state?.portfolioEntry as number | undefined
      if (destination === entry.current) return
      positions.current.set(entry.current, window.scrollY)
      entry.current = destination ?? ++nextEntry.current
      if (destination === undefined) history.replaceState({ ...history.state, portfolioEntry: entry.current }, '')
      setRoute({ page: readPage(), restore: positions.current.get(entry.current) })
    }
    window.addEventListener('popstate', readLocation)
    window.addEventListener('hashchange', readLocation)
    return () => {
      history.scrollRestoration = original
      window.removeEventListener('popstate', readLocation)
      window.removeEventListener('hashchange', readLocation)
    }
  }, [])

  const navigate = useCallback((destination: string, { replace = false, inPage = false } = {}) => {
    if (destination !== page) {
      positions.current.set(entry.current, window.scrollY)
      entry.current = ++nextEntry.current
      history[replace ? 'replaceState' : 'pushState']({ portfolioEntry: entry.current }, '', `#${destination}`)
    }
    setRoute({ page: destination, inPage })
  }, [page])

  function followLink(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const href = (event.target as HTMLElement).closest('a')?.getAttribute('href')
    if (!href?.startsWith('#')) return
    event.preventDefault()
    const destination = href.slice(1)
    navigate(destination, { inPage: view === 'home' && (destination === 'home' || destination === 'projects') })
  }

  const onIntroFinish = useCallback(() => {
    setShowIntro(false)
    navigate('home', { replace: true })
  }, [navigate])

  useLayoutEffect(() => {
    const element = header.current
    if (!element) return
    const root = document.documentElement
    const previous = root.style.scrollPaddingTop
    const updateOffset = () => { root.style.scrollPaddingTop = `${element.offsetHeight}px` }
    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(element)
    return () => {
      observer.disconnect()
      root.style.scrollPaddingTop = previous
    }
  }, [])

  useLayoutEffect(() => {
    const title = project?.name ?? (gallery ? galleries[gallery].title : null)
    document.title = title ? `${title} — Esha Patel` : 'Esha Patel — Design Portfolio'
    if (introVisible) return
    const allowMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (route.restore !== undefined) {
      window.scrollTo({ top: route.restore, behavior: 'instant' })
      document.getElementById(page === 'projects' ? 'projects-grid' : 'content')?.focus({ preventScroll: true })
    } else if (page === 'projects') {
      const grid = document.getElementById('projects-grid')
      grid?.focus({ preventScroll: true })
      grid?.scrollIntoView({ behavior: !route.initial && allowMotion ? 'smooth' : 'instant' })
    } else if (!route.initial || mounted.current) {
      window.scrollTo({ top: 0, behavior: route.inPage && page === 'home' && allowMotion ? 'smooth' : 'instant' })
      document.getElementById('content')?.focus({ preventScroll: true })
    }
    mounted.current = true
  }, [route, page, project, gallery, introVisible])

  return (
    <>
    <div inert={introVisible} onClick={followLink} className="relative min-h-dvh bg-white text-black">
      <a href="#content" onClick={(event) => {
        event.preventDefault()
        const content = document.getElementById('content')
        content?.focus({ preventScroll: true })
        content?.scrollIntoView({ block: 'start' })
      }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-40 focus:bg-white focus:p-3">Skip to content</a>
      <Backdrop detail={project?.id} gallery={gallery} paused={glowPaused} />
      <Header page={page} headerRef={header} />
      <div key={view} className={route.initial || route.inPage ? undefined : 'motion-safe:animate-[page-in_.3s_ease-out]'}>
        {project ? <CaseStudy project={project} /> : gallery ? (
          <GalleryPage page={gallery} glowControl={<GlowControl paused={glowPaused} onToggle={() => setGlowPaused((paused) => !paused)} inFooter />} />
        ) : (
          <Projects glowControl={<GlowControl paused={glowPaused} onToggle={() => setGlowPaused((paused) => !paused)} inFooter />} />
        )}
      </div>
    </div>
    {introVisible && <Loader onFinish={onIntroFinish} explicit={page === 'loader'} />}
    </>
  )
}
