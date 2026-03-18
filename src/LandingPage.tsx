import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Upload,
  Sparkles,
  MessageSquare,
  CloudUpload,
  Cpu,
  ArrowRight,
  Check,
  FileAudio,
  FileText,
  BrainCircuit,
  MessagesSquare,
  ChevronRight,
} from "lucide-react";

/** URL dell'app principale Chloe — aggiorna quando hai il dominio definitivo */
const APP_URL = "#";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

/* ───────────────────── NAVBAR ───────────────────── */
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">Chloe</span>
        </a>

        {/* Center nav links — hidden on mobile */}
        <div className="hidden items-center gap-8 md:flex">
          <button
            onClick={() => scrollToSection("funzionalita")}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Funzionalit&agrave;
          </button>
          <button
            onClick={() => scrollToSection("come-funziona")}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Come Funziona
          </button>
          <button
            onClick={() => scrollToSection("prezzi")}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Prezzi
          </button>
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <a href={APP_URL}>Accedi</a>
          </Button>
          <Button size="sm" asChild>
            <a href={APP_URL}>Inizia Gratis</a>
          </Button>
        </div>
      </div>
    </nav>
  );
}

/* ───────────────────── HERO ───────────────────── */
function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-[400px] w-[400px] rounded-full bg-primary/8 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 pb-20 pt-20 sm:px-6 md:pt-28 lg:flex-row lg:gap-16 lg:pb-28">
        {/* Text side */}
        <div className="flex max-w-xl flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1 text-xs">
            <Sparkles className="size-3 text-primary" />
            Potenziato dall&apos;Intelligenza Artificiale
          </Badge>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Studia in modo pi&ugrave;{" "}
            <span className="text-primary">intelligente</span>, non pi&ugrave;
            difficile
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Carica le tue lezioni audio o documenti. Chloe li trascrive, genera
            flashcard personalizzate e ti permette di chattare con i tuoi
            materiali di studio.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" asChild className="gap-2 text-base">
              <a href={APP_URL}>
                Inizia Gratis
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base"
              onClick={() => scrollToSection("funzionalita")}
            >
              Scopri di pi&ugrave;
            </Button>
          </div>
        </div>

        {/* Visual side — stylized illustration */}
        <div className="flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            {/* Main card */}
            <div className="rounded-2xl border bg-gradient-to-br from-white to-orange-50 p-8 shadow-xl">
              {/* Flow illustration */}
              <div className="flex flex-col gap-6">
                {/* Step: Upload */}
                <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileAudio className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Carica Audio</p>
                    <p className="text-xs text-muted-foreground">
                      lezione_matematica.mp3
                    </p>
                  </div>
                  <Check className="ml-auto size-5 text-green-500" />
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ChevronRight className="size-5 rotate-90 text-primary/40" />
                </div>

                {/* Step: Transcribe */}
                <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Trascrizione</p>
                    <p className="text-xs text-muted-foreground">
                      2.847 parole estratte
                    </p>
                  </div>
                  <Check className="ml-auto size-5 text-green-500" />
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ChevronRight className="size-5 rotate-90 text-primary/40" />
                </div>

                {/* Step: Study */}
                <div className="flex items-center gap-4 rounded-xl border-2 border-primary/20 bg-white p-4 shadow-sm">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <BrainCircuit className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">24 Flashcard</p>
                    <p className="text-xs text-muted-foreground">
                      Pronte per studiare
                    </p>
                  </div>
                  <Badge className="ml-auto text-[10px]">Nuovo</Badge>
                </div>
              </div>
            </div>

            {/* Floating chat bubble */}
            <div className="absolute -bottom-4 -left-4 rounded-xl border bg-white px-4 py-3 shadow-lg sm:-left-8">
              <div className="flex items-center gap-2">
                <MessagesSquare className="size-4 text-primary" />
                <p className="text-xs font-medium">
                  &ldquo;Spiega il teorema di...&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── FEATURES ───────────────────── */
const features = [
  {
    icon: Upload,
    title: "Upload Audio & Documenti",
    description:
      "Carica lezioni registrate, PDF o documenti. Supportiamo file audio fino a 2 ore e documenti fino a 100 pagine.",
  },
  {
    icon: Sparkles,
    title: "Flashcard Intelligenti",
    description:
      "L'intelligenza artificiale analizza i tuoi materiali e genera flashcard mirate per il tuo esame.",
  },
  {
    icon: MessageSquare,
    title: "Chatta con i Materiali",
    description:
      "Fai domande sui tuoi appunti, chiedi riassunti o approfondimenti. Come avere un tutor personale.",
  },
];

function FeaturesSection() {
  return (
    <section
      id="funzionalita"
      className="scroll-mt-20 border-t bg-muted/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1 text-xs">
            Funzionalit&agrave;
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tutto ci&ograve; di cui hai bisogno per studiare
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Strumenti potenti alimentati dall&apos;AI per trasformare il tuo
            modo di studiare.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="group relative overflow-hidden border-t-4 border-t-primary/80 transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                  <f.icon className="size-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="-mt-2">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── HOW IT WORKS ───────────────────── */
const steps = [
  {
    number: 1,
    icon: CloudUpload,
    title: "Carica",
    description:
      "Trascina i tuoi file audio o documenti nella piattaforma",
  },
  {
    number: 2,
    icon: Cpu,
    title: "Elabora",
    description:
      "Chloe trascrive l'audio e analizza i documenti automaticamente",
  },
  {
    number: 3,
    icon: GraduationCap,
    title: "Studia",
    description:
      "Studia con flashcard generate dall'AI o chatta con i tuoi materiali",
  },
];

function HowItWorksSection() {
  return (
    <section id="come-funziona" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1 text-xs">
            Come Funziona
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tre semplici passi
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Dal caricamento allo studio in pochi minuti.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 sm:gap-4 lg:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              {/* Connecting line — hidden on mobile, visible between cards */}
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-12 hidden h-0.5 w-[calc(50%-2rem)] bg-gradient-to-r from-primary/30 to-primary/10 lg:block" />
              )}
              {i > 0 && (
                <div className="absolute left-0 top-12 hidden h-0.5 w-[calc(50%-2rem)] bg-gradient-to-l from-primary/30 to-primary/10 lg:block" />
              )}

              {/* Number badge */}
              <div className="relative mb-6">
                <div className="flex size-24 items-center justify-center rounded-2xl bg-primary/5">
                  <step.icon className="size-10 text-primary" />
                </div>
                <div className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md">
                  {step.number}
                </div>
              </div>

              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── PRICING ───────────────────── */
interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  disabled: boolean;
  popular: boolean;
}

const tiers: PricingTier[] = [
  {
    name: "Gratuito",
    price: "\u20AC0",
    period: "/mese",
    description: "Perfetto per iniziare",
    features: [
      "30 minuti di audio al mese",
      "1 cartella",
      "Flashcard AI",
      "Trascrizione base",
    ],
    cta: "Inizia Gratis",
    disabled: false,
    popular: false,
  },
  {
    name: "Pro",
    price: "\u20AC9.99",
    period: "/mese",
    description: "Per studenti seri",
    features: [
      "10 ore di audio al mese",
      "Cartelle illimitate",
      "Chat con materiali",
      "Supporto prioritario",
      "Flashcard avanzate",
    ],
    cta: "Prossimamente",
    disabled: true,
    popular: true,
  },
  {
    name: "Premium",
    price: "\u20AC19.99",
    period: "/mese",
    description: "Per chi vuole tutto",
    features: [
      "30 ore di audio al mese",
      "Tutto del Pro",
      "Esportazione Anki",
      "API access",
      "Supporto dedicato",
    ],
    cta: "Prossimamente",
    disabled: true,
    popular: false,
  },
];

function PricingSection() {
  return (
    <section
      id="prezzi"
      className="scroll-mt-20 border-t bg-muted/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1 text-xs">
            Prezzi
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Prezzi semplici e trasparenti
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Scegli il piano pi&ugrave; adatto alle tue esigenze.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative flex flex-col ${
                tier.popular
                  ? "border-2 border-primary shadow-lg shadow-primary/10 scale-[1.02]"
                  : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="px-3 py-1 shadow-sm">
                    Pi&ugrave; popolare
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {tier.name}
                </p>
                <CardTitle className="flex items-baseline gap-1 text-4xl font-extrabold">
                  {tier.price}
                  <span className="text-base font-normal text-muted-foreground">
                    {tier.period}
                  </span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {tier.description}
                </p>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                {tier.disabled ? (
                  <Button
                    className="w-full"
                    variant="outline"
                    disabled
                  >
                    {tier.cta}
                  </Button>
                ) : (
                  <Button className="w-full" asChild>
                    <a href={APP_URL}>{tier.cta}</a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── CTA SECTION ───────────────────── */
function CtaSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-12 -top-12 size-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 size-72 rounded-full bg-white/5 blur-2xl" />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Pronto a studiare in modo pi&ugrave; intelligente?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-primary-foreground/80">
              Unisciti agli studenti che gi&agrave; usano Chloe per prepararsi
              agli esami.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="gap-2 text-base font-semibold"
              >
                <a href={APP_URL}>
                  Inizia Gratis
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── FOOTER ───────────────────── */
function Footer() {
  return (
    <footer className="border-t bg-zinc-900 text-zinc-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-12 sm:flex-row sm:justify-between sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </div>
          <span className="text-lg font-bold text-white">Chloe</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <button
            onClick={() => scrollToSection("funzionalita")}
            className="transition-colors hover:text-white"
          >
            Funzionalit&agrave;
          </button>
          <button
            onClick={() => scrollToSection("prezzi")}
            className="transition-colors hover:text-white"
          >
            Prezzi
          </button>
          <a href={APP_URL} className="transition-colors hover:text-white">
            Accedi
          </a>
          <a href={APP_URL} className="transition-colors hover:text-white">
            Registrati
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-zinc-500">
          &copy; 2026 Chloe. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────── LANDING PAGE ───────────────────── */
export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
