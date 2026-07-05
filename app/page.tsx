'use client';

import { type FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronDown,
  ChevronUp,
  Fish,
  Leaf,
  Mail,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Users,
  Waves,
  X
} from 'lucide-react';
import { AnimatedCounter } from '@/components/animated-counter';
import { FloatingWhatsApp } from '@/components/floating-whatsapp';
import { Reveal } from '@/components/reveal';
import { SectionTitle } from '@/components/section-title';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig } from '@/config/site';
import {
  aboutBullets,
  faqs,
  galleryImages,
  heroStats,
  instagramPosts,
  locations,
  navLinks,
  specialHighlights,
  testimonials,
  whyChooseUs
} from '@/data/content';
import { menuSections } from '@/data/menu';

const iconMap = {
  sparkles: Sparkles,
  diamond: ShieldCheck,
  timer: Timer,
  users: Users,
  leaf: Leaf,
  award: Award
} as const;

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 700);
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (lightbox === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleReserve = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || 'Guest');
    const date = String(formData.get('date') || 'soon');
    const time = String(formData.get('time') || 'preferred time');
    const guests = String(formData.get('guests') || '2');
    const phone = String(formData.get('phone') || '');
    const email = String(formData.get('email') || '');
    const branch = String(formData.get('branch') || 'La Marsa');
    const notes = String(formData.get('notes') || '');

    const message = [
      `Reservation request from ${name}`,
      `Branch: ${branch}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      notes ? `Notes: ${notes}` : ''
    ]
      .filter(Boolean)
      .join('. ');

    openWhatsApp(message);
  };

  const selectedImage = lightbox === null ? null : galleryImages[lightbox];

  return (
    <main className="relative overflow-x-clip bg-navy-950 text-white">
      <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-transparent via-gold to-white" style={{ scaleX: progress }} />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-white/10 bg-navy-950/75 shadow-luxury backdrop-blur-2xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-2xl shadow-glow transition-transform duration-300 group-hover:scale-105" aria-hidden="true">
              {siteConfig.logo.mark}
            </span>
            <div>
              <div className="font-display text-lg leading-none tracking-[0.22em] text-white sm:text-xl">{siteConfig.logo.text}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.35em] text-white/45">{siteConfig.logo.tagline}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-medium text-white/72 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="outline" size="sm" type="button" onClick={() => openWhatsApp(siteConfig.whatsapp.message)}>
              Reserve
            </Button>
            <Button variant="gold" size="sm" type="button" onClick={() => scrollToSection('menu')}>
              Menu
            </Button>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/90 backdrop-blur transition hover:bg-white/12 lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="border-t border-white/10 bg-navy-950/95 px-4 py-5 backdrop-blur-2xl lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/85"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex gap-3">
                  <Button className="flex-1" variant="gold" type="button" onClick={() => openWhatsApp(siteConfig.whatsapp.message)}>
                    Reserve
                  </Button>
                  <Button className="flex-1" variant="outline" type="button" onClick={() => scrollToSection('contact')}>
                    Contact
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <section id="top" className="relative min-h-screen overflow-hidden pt-24">
        <div className="absolute inset-0">
          <Image src={siteConfig.images.hero} alt="Signature seafood platter with elegant plating" fill priority className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,26,39,0.3)_0%,rgba(8,26,39,0.62)_40%,rgba(8,26,39,0.92)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.2),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_20%)]" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.4em] text-gold/95 backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_18px_rgba(212,175,55,0.9)]" />
                  Premium seafood restaurant in Tunisia
                </div>
                <h1 className="mt-7 text-5xl leading-[0.92] text-white sm:text-7xl lg:text-[6.5rem]">
                  Fresh Seafood.
                  <span className="mt-2 block text-gold">Unforgettable Experience.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                  Experience premium seafood prepared with care in La Marsa and Laouina. Shrimp Time blends coastal freshness with a polished, modern dining atmosphere.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Button variant="gold" size="lg" type="button" onClick={() => scrollToSection('menu')}>
                    View Menu <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="lg" type="button" onClick={() => scrollToSection('contact')}>
                    Reserve Table
                  </Button>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {heroStats.map((stat) => (
                    <Card key={stat.label} className="glass border-white/10 bg-white/6 p-5">
                      <div className="text-3xl font-semibold text-gold">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="mt-2 text-sm text-white/70">{stat.label}</div>
                    </Card>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative mx-auto max-w-xl lg:ml-auto">
                <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-gold/20 blur-3xl" />
                <div className="absolute -right-6 top-28 h-20 w-20 rounded-full bg-white/20 blur-3xl" />
                <Card className="luxury-ring overflow-hidden border-white/12 bg-white/8 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.4)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                    <Image src={siteConfig.images.hero} alt="Elegant seafood platter close-up" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 rounded-[24px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                      <p className="text-xs uppercase tracking-[0.35em] text-gold/90">Signature atmosphere</p>
                      <p className="mt-2 text-lg font-semibold">Fine dining, warm service, and seafood that looks as good as it tastes.</p>
                    </div>
                  </div>
                </Card>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-4 bottom-10 rounded-3xl border border-white/12 bg-navy-900/75 p-4 shadow-luxury backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                      <Waves className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Fresh catch daily</p>
                      <p className="text-xs text-white/58">Selected with care</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>

          <motion.button
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            onClick={() => scrollToSection('about')}
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/60 md:flex"
            type="button"
            aria-label="Scroll to about section"
          >
            <span className="h-10 w-6 rounded-full border border-white/25 p-1">
              <span className="block h-2 w-2 rounded-full bg-gold" />
            </span>
            Scroll
          </motion.button>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-gold/20 blur-3xl" />
              <Card className="luxury-ring overflow-hidden p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Image
                    src={siteConfig.images.about}
                    alt="Seafood restaurant interior with polished finish"
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Card>
              <div className="absolute -bottom-6 right-4 rounded-[28px] border border-white/10 bg-navy-900/80 px-5 py-4 shadow-luxury backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-gold/90">La Marsa • Laouina</p>
                <p className="mt-1 text-sm text-white/75">Built for elegant dinners and family celebrations.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.45em] text-gold/90">About Shrimp Time</p>
              <h2 className="mt-4 text-4xl text-white sm:text-5xl">A premium seafood experience with a polished coastal soul.</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
                Shrimp Time was designed to feel intimate, elevated, and memorable. From fresh seafood and daily preparation to signature sauces and attentive service, every detail aims to deliver a refined dining experience that feels special from the first glance to the last bite.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {aboutBullets.map((bullet) => (
                  <Card key={bullet} className="border-white/10 bg-white/6 p-5">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 rounded-full bg-gold/15 p-2 text-gold">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <p className="text-sm leading-6 text-white/78">{bullet}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="menu" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Menu"
          title="Inspired by your menu image, refined for a premium digital experience."
          description="Each category is structured like a luxury menu board, elevated with editorial imagery, glass panels, and polished spacing."
        />

        <div className="mt-14 space-y-16">
          {menuSections.map((section, sectionIndex) => (
            <Reveal key={section.id} delay={sectionIndex * 0.06}>
              <div>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h3 className="text-3xl text-white sm:text-4xl">{section.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">{section.subtitle}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/55">
                    <Fish className="h-4 w-4 text-gold" /> Curated section
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {section.items.map((item) => (
                    <motion.article
                      key={`${item.name}-${item.price}`}
                      whileHover={{ y: -8, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/6 shadow-luxury backdrop-blur-xl"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition duration-700 group-hover:scale-110"
                          sizes="(max-width: 1280px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                        <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-navy-950/55 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-gold backdrop-blur-xl">
                          {section.title}
                        </div>
                      </div>
                      <div className="p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-xl text-white">{item.name}</h4>
                            <p className="mt-2 text-sm leading-6 text-white/68">{item.description}</p>
                          </div>
                          <div className="rounded-2xl border border-gold/20 bg-gold/10 px-3 py-2 text-sm font-semibold text-gold">{item.price}</div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="chef" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <Reveal>
            <Card className="relative overflow-hidden border-white/12 bg-[linear-gradient(135deg,rgba(212,175,55,0.14),rgba(255,255,255,0.05),rgba(8,26,39,0.85))] p-8 sm:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gold/15 blur-3xl" />
              <p className="text-sm font-semibold uppercase tracking-[0.45em] text-gold/90">Chef&apos;s Special</p>
              <h2 className="mt-4 max-w-xl text-4xl text-white sm:text-5xl">The kind of plated seafood experience that feels built for celebration.</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
                This section is designed as the hero of the menu: oversized visual presence, gold accent lighting, and a composition that feels more like an editorial campaign than a restaurant card.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {specialHighlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/80">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                    {highlight}
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-[32px] border border-white/10 shadow-[0_25px_100px_rgba(0,0,0,0.35)]">
              <Image
                src={siteConfig.images.chef}
                alt="Chef plating seafood in a restaurant kitchen"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/75 backdrop-blur-xl">
                Luxury plating
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-gold/90">Recommended</p>
                    <p className="mt-2 text-lg font-semibold text-white">Signature seafood platter with bright citrus and a gold finish.</p>
                  </div>
                  <div className="rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-lg font-semibold text-gold">Chef&apos;s pick</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="gallery" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Gallery"
          title="A masonry wall of seafood, atmosphere, and premium hospitality."
          description="Click any photo to open the full image. The gallery is intentionally visual-heavy so the site feels like a luxury brand story, not a blank template."
        />

        <div className="mt-14 columns-1 gap-5 sm:columns-2 xl:columns-3">
          {galleryImages.map((image, index) => (
            <motion.button
              key={`${image.src}-${index}`}
              whileHover={{ scale: 1.01 }}
              className="mb-5 block w-full overflow-hidden rounded-[28px] border border-white/10 bg-white/6 p-2 text-left shadow-luxury"
              onClick={() => setLightbox(index)}
              type="button"
              aria-label={`Open gallery image: ${image.alt}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-700 hover:scale-110" sizes="(max-width: 1280px) 100vw, 33vw" />
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selectedImage !== null ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-2xl"
              onClick={() => setLightbox(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedImage.alt}
            >
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 20 }}
                className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-white/8 shadow-[0_30px_140px_rgba(0,0,0,0.6)]"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image src={selectedImage.src} alt={selectedImage.alt} fill className="object-cover" sizes="100vw" />
                </div>
                <button
                  className="absolute right-4 top-4 rounded-full border border-white/10 bg-navy-950/65 p-3 text-white backdrop-blur-xl"
                  onClick={() => setLightbox(null)}
                  aria-label="Close image"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why choose us"
          title="The details that make the experience feel expensive."
          description="Strong service, fresh ingredients, and a visual identity that feels as polished as a destination restaurant campaign."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Sparkles;

            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <Card className="h-full border-white/10 bg-white/6 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">{item.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <SectionTitle
          eyebrow="Testimonials"
          title="Guest feedback presented like a luxury editorial ribbon."
          description="The moving strip adds motion without feeling gimmicky and keeps the section visually active on large screens."
        />

        <div className="mt-14 overflow-hidden">
          <div className="flex w-[200%] gap-5 animate-marquee hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <Card key={`${testimonial.name}-${index}`} className="w-[90vw] max-w-[420px] flex-none border-white/10 bg-white/6 p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/10">
                    <Image src={testimonial.image} alt={`${testimonial.name} testimonial portrait`} fill className="object-cover" sizes="64px" />
                  </div>
                  <div>
                    <p className="text-lg text-white">{testimonial.name}</p>
                    <p className="text-sm text-white/55">{testimonial.role}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-gold">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-white/72">{testimonial.quote}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="locations" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Locations"
          title="Two elegant locations, both anchored in the coastal dining experience."
          description="The map embeds and address cards make the site practical, not just beautiful."
        />

        <div className="mt-14 grid gap-6 xl:grid-cols-2">
          {locations.map((location) => (
            <Reveal key={location.name}>
              <Card className="overflow-hidden border-white/10 bg-white/6">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Location</p>
                      <CardTitle className="mt-3 text-3xl">{location.name}</CardTitle>
                      <CardDescription className="mt-2 text-base">{location.address}</CardDescription>
                    </div>
                    <div className="rounded-2xl border border-gold/20 bg-gold/10 px-3 py-2 text-sm font-semibold text-gold">Open now</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="overflow-hidden rounded-[26px] border border-white/10">
                    <iframe
                      title={`${location.name} map`}
                      src={location.mapEmbedUrl}
                      className="h-[320px] w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" type="button" onClick={() => openWhatsApp(`I would like to visit the ${location.name} branch.`)}>
                      <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                    </Button>
                    <Button variant="gold" type="button" onClick={() => scrollToSection('contact')}>
                      Reserve here
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact"
          title="Reserve a table, ask a question, or start the evening on WhatsApp."
          description="The contact area doubles as the reservation section and keeps the conversion path obvious across desktop and mobile."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <Card className="h-full border-white/10 bg-white/6 p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Details</p>
              <div className="mt-6 space-y-4 text-sm text-white/76">
                <a href={`tel:+${siteConfig.contact.phoneDigits}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-4 transition hover:bg-white/10">
                  <Phone className="h-4 w-4 text-gold" /> {siteConfig.contact.phoneDisplay}
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-4 transition hover:bg-white/10">
                  <Mail className="h-4 w-4 text-gold" /> {siteConfig.contact.email}
                </a>
                <button
                  onClick={() => openWhatsApp('Hello Shrimp Time, I would like to make a reservation.')}
                  className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-left transition hover:bg-white/10"
                  type="button"
                >
                  <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp reservation
                </button>
              </div>

              <div className="mt-8 rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(212,175,55,0.16),rgba(255,255,255,0.06),rgba(8,26,39,0.9))] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Opening hours</p>
                <div className="mt-4 space-y-3">
                  {siteConfig.openingHours.map((entry) => (
                    <div key={entry.label} className="flex items-start justify-between gap-4 text-sm text-white/76">
                      <span>{entry.label}</span>
                      <span className="text-right text-white/58">{entry.hours}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-white/68">Open for lunch and dinner, with reservation support optimized for both locations and busy weekend traffic.</p>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="border-white/10 bg-white/6 p-6 sm:p-8">
              <form onSubmit={handleReserve} className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-2 block text-sm text-white/70">
                    Name
                  </label>
                  <Input id="name" name="name" autoComplete="name" required placeholder="Your name" />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="mb-2 block text-sm text-white/70">
                    Phone
                  </label>
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="Phone number" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-white/70">
                    Email
                  </label>
                  <Input id="email" name="email" type="email" autoComplete="email" placeholder="Email address" />
                </div>
                <div>
                  <label htmlFor="branch" className="mb-2 block text-sm text-white/70">
                    Branch
                  </label>
                  <select id="branch" name="branch" className="h-12 w-full rounded-2xl border border-white/10 bg-white/6 px-4 text-white outline-none transition focus:border-gold/70">
                    <option className="bg-navy-950">La Marsa</option>
                    <option className="bg-navy-950">Laouina</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className="mb-2 block text-sm text-white/70">
                    Date
                  </label>
                  <Input id="date" name="date" type="date" required />
                </div>
                <div>
                  <label htmlFor="time" className="mb-2 block text-sm text-white/70">
                    Time
                  </label>
                  <Input id="time" name="time" type="time" required />
                </div>
                <div>
                  <label htmlFor="guests" className="mb-2 block text-sm text-white/70">
                    Guests
                  </label>
                  <Input id="guests" name="guests" type="number" min="1" defaultValue="2" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="mb-2 block text-sm text-white/70">
                    Notes
                  </label>
                  <Textarea id="notes" name="notes" rows={5} placeholder="Occasion, preferences, allergies, special request" />
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-4">
                  <Button type="submit" variant="gold" size="lg">
                    Reserve by WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={() => openWhatsApp('Please share your menu and available reservation times.')}>
                    Send quick WhatsApp
                  </Button>
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <Card className="border-white/10 bg-white/6 p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Instagram feed</p>
              <h3 className="mt-3 text-3xl text-white">Recent moments from the restaurant.</h3>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {instagramPosts.map((post, index) => (
                  <div key={`${post}-${index}`} className="relative aspect-square overflow-hidden rounded-[22px] border border-white/10">
                    <Image src={post} alt={`Instagram post ${index + 1}`} fill className="object-cover transition duration-700 hover:scale-110" sizes="(max-width: 1280px) 50vw, 25vw" />
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="h-full border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(212,175,55,0.12))] p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Service details</p>
              <h3 className="mt-3 text-3xl text-white">Open every day with reservation support.</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                Keep the restaurant easy to reach across phone, WhatsApp, maps, and social. This card can be extended later with delivery apps or private event links.
              </p>

              <div className="mt-6 grid gap-3">
                {siteConfig.openingHours.map((entry) => (
                  <div key={entry.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/76">
                    <span>{entry.label}</span>
                    <span className="text-white/58">{entry.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/70">
                <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
                <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
                <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.tiktok} target="_blank" rel="noreferrer noopener">
                  TikTok
                </a>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Questions answered with the same clarity as the design."
          description="The goal is to remove friction before the reservation or visit happens."
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const open = faqOpen === index;

            return (
              <Card key={faq.question} className="overflow-hidden border-white/10 bg-white/6">
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setFaqOpen(open ? null : index)}
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${index}`}
                >
                  <span className="text-lg text-white">{faq.question}</span>
                  {open ? <ChevronUp className="h-5 w-5 text-gold" /> : <ChevronDown className="h-5 w-5 text-gold" />}
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={`faq-panel-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm leading-7 text-white/68">{faq.answer}</div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/8 text-2xl" aria-hidden="true">
                {siteConfig.logo.mark}
              </span>
              <div>
                <p className="font-display text-2xl tracking-[0.2em]">{siteConfig.logo.text}</p>
                <p className="text-xs uppercase tracking-[0.35em] text-white/50">{siteConfig.logo.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/62">
              Premium seafood, elegant service, and a visual identity designed to feel like a high-end coastal destination.
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Quick links</p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Opening hours</p>
            <div className="mt-4 space-y-3 text-sm text-white/68">
              {siteConfig.openingHours.map((entry) => (
                <div key={entry.label} className="flex items-start justify-between gap-4">
                  <span>{entry.label}</span>
                  <span className="text-right text-white/55">{entry.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold/90">Social</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/70">
              <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
              <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer noopener">
                Facebook
              </a>
              <a className="rounded-full border border-white/10 bg-white/6 px-4 py-2 transition hover:bg-white/10" href={siteConfig.socialLinks.tiktok} target="_blank" rel="noreferrer noopener">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm text-white/45">
          © 2026 {siteConfig.name}. Crafted for a premium seafood experience in Tunisia.
        </div>
      </footer>

      <FloatingWhatsApp />

      <AnimatePresence>
        {showTop ? (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white shadow-luxury backdrop-blur-xl transition hover:bg-white/16"
            aria-label="Back to top"
            type="button"
          >
            <ArrowRight className="h-5 w-5 rotate-[-90deg]" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
