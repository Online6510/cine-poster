'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Film, ShieldCheck, Sparkles } from 'lucide-react'

type Scene = {
  n: string
  k: string
  title: string
  line: string
  screen: string
  overlay?: string
  overlayTitle?: string
}

const scenes: Scene[] = [
  { n: '01', k: 'HOME', title: 'Нүүр хуудас', line: 'Онцлох кино, cinematic hero banner.', screen: '/showcase/home.png' },
  { n: '02', k: 'BROWSE', title: 'Бүх кино', line: 'Төрөл, жил, үнэлгээгээр шүүнэ.', screen: '/showcase/browse.png' },
  { n: '03', k: 'SEARCH', title: 'Хайлт', line: 'Бичмэгц тохирох кинонууд гарна.', screen: '/showcase/browse.png', overlay: '/showcase/search.png', overlayTitle: 'Live search' },
  { n: '04', k: 'DETAIL', title: 'Киноны дэлгэрэнгүй', line: 'Үзэх, хадгалах, premium мэдээлэл.', screen: '/showcase/detail.png' },
  { n: '05', k: 'WATCHLIST', title: 'Миний жагсаалт', line: 'Дараа үзэх киногоо хадгална.', screen: '/showcase/watchlist.png' },
  { n: '06', k: 'PREMIUM', title: 'Premium төлбөр', line: 'Order ID, банк, screenshot upload.', screen: '/showcase/premium.png' },
  { n: '07', k: 'LOGIN', title: 'Нэвтрэх', line: 'Цэвэрхэн auth дэлгэц.', screen: '/showcase/login.png' },
  { n: '08', k: 'ADMIN', title: 'Админ самбар', line: 'Контент, хэрэглэгч, төлбөрийн хяналт.', screen: '/showcase/admin.png' }
]

const floatingShots = [
  { title: 'Home', meta: 'Hero', image: '/showcase/home.png' },
  { title: 'Detail', meta: 'Premium', image: '/showcase/detail.png' },
  { title: 'Watchlist', meta: 'Save', image: '/showcase/watchlist.png' },
  { title: 'Premium', meta: 'Payment', image: '/showcase/premium.png' },
  { title: 'Login', meta: 'Auth', image: '/showcase/login.png' },
  { title: 'Admin', meta: 'CMS', image: '/showcase/admin.png' }
]

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

function MiniPoster({ item, className = '' }: { item: (typeof floatingShots)[number]; className?: string }) {
  return (
    <div className={cn('poster-glow relative h-32 w-56 overflow-hidden rounded-2xl border border-white/15 bg-black/80 p-1', className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[1rem] bg-black">
        <Image src={item.image} alt={item.title} fill className="object-contain object-center" sizes="224px" />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(to_top,rgba(0,0,0,.72),rgba(0,0,0,.08),rgba(0,0,0,.03))]" />
      <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2 py-1 text-[8px] font-bold uppercase tracking-[.2em] text-white/75">
        {item.meta}
      </div>
      <div className="absolute bottom-3 left-3 right-3">
        <p className="truncate text-xs font-black leading-tight text-white">{item.title}</p>
        <p className="mt-0.5 text-[9px] uppercase tracking-[.18em] text-white/45">Cine Mongolia</p>
      </div>
    </div>
  )
}

function BrowserMockup({ scene, active }: { scene: Scene; active: number }) {
  return (
    <div className="device-glow relative w-[min(90vw,1040px)] overflow-hidden rounded-[1.8rem] border border-white/15 bg-zinc-950/92 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[.045] px-4 py-3 sm:px-5">
        <div className="flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="hidden rounded-full border border-white/10 bg-black/35 px-4 py-1.5 text-xs font-semibold text-white/55 sm:block">
          cine-mongolia.vercel.app / {scene.k.toLowerCase()}
        </div>
        <div className="rounded-full border border-white/10 bg-white/[.055] px-3 py-1 text-[10px] font-black uppercase tracking-[.2em] text-white/55">
          {scene.n}
        </div>
      </div>

      <div className="relative h-[470px] overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.08),transparent_32%),linear-gradient(180deg,#050506,#0a0a0d)] sm:h-[585px]">
        <motion.div
          key={scene.screen}
          initial={{ opacity: 0, scale: 0.985, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="absolute inset-0 p-3 sm:p-4"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-black/75">
            <Image
              src={scene.screen}
              alt={scene.title}
              fill
              className="object-contain object-center"
              priority={active <= 1}
              sizes="(max-width: 1024px) 90vw, 1040px"
            />
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(147,51,234,.10),transparent_25%),radial-gradient(circle_at_16%_42%,rgba(220,38,38,.10),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.18),rgba(0,0,0,0)_22%,rgba(0,0,0,.10))]" />

        <div className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.24em] text-white/70 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          {scene.k}
        </div>

        {scene.overlay && (
          <motion.div
            initial={{ opacity: 0, x: 60, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="absolute right-4 top-16 z-20 w-[220px] overflow-hidden rounded-[1.4rem] border border-white/15 bg-black/80 p-2 shadow-2xl backdrop-blur sm:right-7 sm:top-20 sm:w-[300px]"
          >
            <div className="relative h-[310px] overflow-hidden rounded-[1rem] bg-black sm:h-[390px]">
              <Image src={scene.overlay} alt={scene.overlayTitle || 'Overlay'} fill className="object-contain object-top" sizes="300px" />
            </div>
            <div className="px-2 py-3">
              <p className="text-[10px] font-black uppercase tracking-[.24em] text-white/50">{scene.overlayTitle}</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function ReelObject({ className = '' }: { className?: string }) {
  return (
    <div className={cn('preserve-3d float-soft relative h-36 w-36 rounded-full border border-white/15 bg-zinc-900/90 p-5 shadow-[0_0_80px_rgba(239,68,68,.14)]', className)}>
      <div className="reel-hole absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/80" />
      <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500" />
    </div>
  )
}

function CameraObject({ className = '' }: { className?: string }) {
  return (
    <div className={cn('float-soft relative h-28 w-44 rounded-[2rem] border border-white/15 bg-zinc-950/90 shadow-[0_0_80px_rgba(255,255,255,.08)]', className)}>
      <div className="absolute -top-7 left-8 h-12 w-12 rounded-full border border-white/15 bg-zinc-900" />
      <div className="absolute -top-7 right-8 h-12 w-12 rounded-full border border-white/15 bg-zinc-900" />
      <div className="absolute left-7 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full border border-red-300/25 bg-black">
        <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/35" />
      </div>
      <div className="absolute right-5 top-7 h-4 w-10 rounded-full bg-white/12" />
      <div className="absolute right-5 top-14 h-4 w-16 rounded-full bg-white/8" />
    </div>
  )
}

function FloatingPanel({ src, title, className = '' }: { src: string; title: string; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-[1.5rem] border border-white/15 bg-black/80 p-2 shadow-[0_0_90px_rgba(147,51,234,.10)] backdrop-blur-xl', className)}>
      <div className="relative h-[260px] w-[210px] overflow-hidden rounded-[1rem] bg-black sm:h-[320px] sm:w-[250px]">
        <Image src={src} alt={title} fill className="object-contain object-center" sizes="250px" />
      </div>
      <div className="px-2 py-3">
        <p className="text-[10px] font-black uppercase tracking-[.24em] text-white/55">{title}</p>
      </div>
    </div>
  )
}

function ProgressPill({ progress, active }: { progress: number; active: number }) {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 w-[min(92vw,660px)] -translate-x-1/2 rounded-full border border-white/10 bg-black/45 p-2 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="ml-2 text-xs font-black text-white/70">{scenes[active]?.n}</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-red-700 via-fuchsia-500 to-white" style={{ width: `${Math.max(3, progress * 100)}%` }} />
        </div>
        <span className="mr-2 hidden text-xs font-bold uppercase tracking-[.2em] text-white/45 sm:block">scroll</span>
      </div>
    </div>
  )
}

export default function ScrollShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [progressNum, setProgressNum] = useState(0)

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setProgressNum(latest)
    setActive(Math.min(scenes.length - 1, Math.floor(latest * scenes.length)))
  })

  const currentScene = scenes[active] ?? scenes[0]

  const deviceTransform = useTransform(scrollYProgress, [0, 0.14, 0.28, 0.42, 0.56, 0.72, 0.86, 1], [
    'translate3d(0, 40px, 0) rotateX(8deg) rotateY(-15deg) scale(.78)',
    'translate3d(0, 0, 170px) rotateX(0deg) rotateY(0deg) scale(.96)',
    'translate3d(-42px, -4px, 210px) rotateX(0deg) rotateY(12deg) scale(.94)',
    'translate3d(46px, -2px, 190px) rotateX(4deg) rotateY(-12deg) scale(.92)',
    'translate3d(0, -14px, 230px) rotateX(-2deg) rotateY(0deg) scale(1)',
    'translate3d(-24px, -10px, 210px) rotateX(2deg) rotateY(12deg) scale(.95)',
    'translate3d(26px, -8px, 170px) rotateX(2deg) rotateY(-10deg) scale(.9)',
    'translate3d(0, -44px, 70px) rotateX(12deg) rotateY(18deg) scale(.78)'
  ])

  const titleY = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], ['0px', '-10px', '-10px', '-50px'])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.88, 1], [1, 0.82, 0.82, 0])
  const stageScale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.78, 1], [0.86, 1, 1.06, 1, 0.82])

  const posterTransforms = [
    useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['translate3d(-42vw,8vh,-120px) rotateY(42deg) rotateZ(-12deg)', 'translate3d(-31vw,-8vh,190px) rotateY(18deg) rotateZ(-4deg)', 'translate3d(-22vw,18vh,140px) rotateY(-12deg) rotateZ(8deg)', 'translate3d(-45vw,-2vh,40px) rotateY(40deg) rotateZ(-16deg)', 'translate3d(-58vw,18vh,-260px) rotateY(72deg) rotateZ(-24deg)']),
    useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['translate3d(36vw,2vh,-180px) rotateY(-48deg) rotateZ(10deg)', 'translate3d(26vw,12vh,170px) rotateY(-22deg) rotateZ(4deg)', 'translate3d(44vw,-11vh,210px) rotateY(-38deg) rotateZ(-6deg)', 'translate3d(24vw,20vh,120px) rotateY(14deg) rotateZ(10deg)', 'translate3d(56vw,-12vh,-220px) rotateY(-74deg) rotateZ(22deg)']),
    useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['translate3d(-20vw,-30vh,-260px) rotateX(18deg) rotateY(20deg) rotateZ(8deg)', 'translate3d(-2vw,-34vh,80px) rotateX(0deg) rotateY(0deg) rotateZ(-5deg)', 'translate3d(18vw,-28vh,240px) rotateX(-8deg) rotateY(-20deg) rotateZ(7deg)', 'translate3d(-12vw,-35vh,120px) rotateX(12deg) rotateY(18deg) rotateZ(-10deg)', 'translate3d(0vw,-48vh,-100px) rotateX(22deg) rotateY(0deg) rotateZ(0deg)']),
    useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['translate3d(15vw,34vh,-220px) rotateY(-25deg) rotateZ(-10deg)', 'translate3d(5vw,32vh,130px) rotateY(12deg) rotateZ(9deg)', 'translate3d(-25vw,25vh,220px) rotateY(32deg) rotateZ(-5deg)', 'translate3d(30vw,28vh,180px) rotateY(-18deg) rotateZ(11deg)', 'translate3d(10vw,52vh,-180px) rotateY(-5deg) rotateZ(30deg)']),
    useTransform(scrollYProgress, [0, 0.33, 0.66, 1], ['translate3d(-54vw,-22vh,-300px) rotateY(70deg) rotateZ(-20deg)', 'translate3d(-39vw,-20vh,70px) rotateY(34deg) rotateZ(-8deg)', 'translate3d(-18vw,-18vh,230px) rotateY(-18deg) rotateZ(5deg)', 'translate3d(-50vw,-34vh,-180px) rotateY(80deg) rotateZ(-26deg)']),
    useTransform(scrollYProgress, [0, 0.33, 0.66, 1], ['translate3d(58vw,31vh,-330px) rotateY(-70deg) rotateZ(20deg)', 'translate3d(42vw,25vh,90px) rotateY(-34deg) rotateZ(10deg)', 'translate3d(18vw,30vh,240px) rotateY(18deg) rotateZ(-8deg)', 'translate3d(52vw,40vh,-160px) rotateY(-80deg) rotateZ(24deg)'])
  ]

  const authTransform = useTransform(scrollYProgress, [0, 0.2, 0.55, 0.82, 1], [
    'translate3d(56vw,-18vh,-280px) rotateY(-58deg) rotateZ(10deg) scale(.72)',
    'translate3d(48vw,-12vh,-20px) rotateY(-28deg) rotateZ(6deg) scale(.84)',
    'translate3d(54vw,-2vh,70px) rotateY(-38deg) rotateZ(10deg) scale(.92)',
    'translate3d(30vw,-4vh,180px) rotateY(-18deg) rotateZ(2deg) scale(1)',
    'translate3d(60vw,-18vh,-280px) rotateY(-80deg) rotateZ(16deg) scale(.58)'
  ])

  const reelTransform = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], ['translate3d(-46vw,-20vh,-120px) rotateZ(0deg) scale(.8)', 'translate3d(-31vw,9vh,160px) rotateZ(160deg) scale(1)', 'translate3d(-48vw,22vh,40px) rotateZ(330deg) scale(.9)', 'translate3d(-60vw,-5vh,-240px) rotateZ(560deg) scale(.55)'])
  const cameraTransform = useTransform(scrollYProgress, [0, 0.4, 0.75, 1], ['translate3d(42vw,-24vh,-160px) rotateY(-24deg) rotateZ(-8deg) scale(.7)', 'translate3d(34vw,-12vh,190px) rotateY(-16deg) rotateZ(2deg) scale(1)', 'translate3d(44vw,8vh,80px) rotateY(-42deg) rotateZ(8deg) scale(.92)', 'translate3d(62vw,-22vh,-280px) rotateY(-80deg) rotateZ(20deg) scale(.55)'])

  return (
    <main className="noise min-h-screen overflow-x-clip bg-black text-white">
      <div ref={wrapRef} className="relative h-[820vh]">
        <section className="sticky top-0 h-screen overflow-hidden perspective-scene">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(220,38,38,.16),transparent_36%),radial-gradient(circle_at_30%_10%,rgba(147,51,234,.15),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,.1),transparent_24%)]" />
          <div className="absolute inset-0 cinema-grid opacity-[.16] grid-mask" />

          <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-red-300/25 bg-red-500/15 shadow-[0_0_40px_rgba(239,68,68,.18)]">
                <Film className="h-5 w-5 text-red-100" />
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-[.24em] text-white">Cine Mongolia</p>
                <p className="hidden text-xs text-white/45 sm:block">3D scroll showcase</p>
              </div>
            </div>
            <a href="https://cine-mongolia.vercel.app" className="group rounded-full border border-white/10 bg-white/[.06] px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-white/70 backdrop-blur hover:border-red-300/35 hover:text-white">
              сайт руу <ArrowUpRight className="ml-1 inline h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <motion.div style={{ y: titleY, opacity: titleOpacity }} className="pointer-events-none absolute left-1/2 top-[9vh] z-20 w-[min(92vw,860px)] -translate-x-1/2 text-center">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-red-300/20 bg-red-500/10 px-4 py-2 text-[11px] font-black uppercase tracking-[.26em] text-red-100/80 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> scroll showcase
            </div>
            <h1 className="text-4xl font-black tracking-[-.08em] text-white sm:text-6xl md:text-7xl">Cine Mongolia</h1>
            <p className="mt-3 text-base font-semibold text-white/55 sm:text-xl">Таны кино ертөнц нэг дор</p>
          </motion.div>

          <div className="absolute inset-0 flex items-center justify-center preserve-3d">
            {floatingShots.map((poster, index) => (
              <motion.div key={poster.title} style={{ transform: posterTransforms[index] }} className="absolute z-10 preserve-3d">
                <MiniPoster item={poster} className={cn(index > 3 && 'hidden sm:block')} />
              </motion.div>
            ))}

            <motion.div style={{ transform: reelTransform }} className="absolute z-[9] hidden preserve-3d md:block"><ReelObject /></motion.div>
            <motion.div style={{ transform: cameraTransform }} className="absolute z-[9] hidden preserve-3d lg:block"><CameraObject /></motion.div>
            <motion.div style={{ transform: authTransform }} className="absolute z-[11] hidden preserve-3d xl:block"><FloatingPanel src="/showcase/login.png" title="Auth flow" /></motion.div>
            <motion.div style={{ transform: deviceTransform, scale: stageScale }} className="absolute z-20 preserve-3d"><BrowserMockup scene={currentScene} active={active} /></motion.div>
          </div>

          <div className="pointer-events-none absolute bottom-[8.5vh] left-1/2 z-30 w-[min(88vw,520px)] -translate-x-1/2 text-center">
            <motion.div key={active} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease: 'easeOut' }} className="mx-auto rounded-[1.6rem] border border-white/10 bg-black/62 p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-2 flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[.24em] text-red-100/55">
                <ShieldCheck className="h-4 w-4" /> {currentScene.n} / {currentScene.k}
              </div>
              <h2 className="text-xl font-black tracking-[-.04em] text-white sm:text-2xl">{currentScene.title}</h2>
              <p className="mt-1 text-sm leading-6 text-white/60">{currentScene.line}</p>
            </motion.div>
          </div>
        </section>
      </div>

      <section className="relative -mt-24 px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/[.055] p-6 backdrop-blur-xl sm:p-8">
          <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[.28em] text-red-100/50">final</p>
              <h2 className="mt-2 text-3xl font-black tracking-[-.06em] sm:text-5xl">Монголын кино платформын шинэ үе</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="https://cine-mongolia.vercel.app" className="rounded-full bg-white px-5 py-3 text-center text-sm font-black text-black hover:bg-red-100">Үндсэн сайт</a>
              <a href="https://cine-mongolia.vercel.app/admin" className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-black text-white/80 hover:border-red-300/40 hover:text-white">Admin demo</a>
            </div>
          </div>
        </div>
      </section>

      <ProgressPill progress={progressNum} active={active} />
    </main>
  )
}
