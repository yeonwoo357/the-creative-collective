import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { LocateFixed, MapPin, Star } from "@/components/PixelIcons";
import { writeLocal, ONBOARDING_KEY, PROFILE_KEY, EMPTY_PROFILE, type MyProfile, type Onboarding } from "@/lib/store";
import { discountCodeForEmail } from "@/lib/offer";
import { ProfileForm } from "@/components/ProfileForm";
import { useI18n } from "@/lib/i18n";
import namedLogo from "@/assets/named-logo-white.png";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Join the collective — NAMED" },
      { name: "description", content: "Set up your NAMED Collective profile in five quick steps." },
      { property: "og:title", content: "Join the collective — NAMED" },
      { property: "og:description", content: "Set up your NAMED Collective profile in five quick steps." },
    ],
  }),
  component: OnboardingPage,
});

function OnboardingPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const [location, setLocation] = useState("");
  const [intent, setIntent] = useState<Onboarding["intent"]>("");
  const offerCode = discountCodeForEmail(email);

  const next = () => setStep((s) => s + 1);
  const finish = (profile?: MyProfile) => {
    if (profile && !writeLocal(PROFILE_KEY, profile)) {
      toast("That's a lot of work! Remove a video or two and try again.");
      return;
    }
    writeLocal<Onboarding>(ONBOARDING_KEY, {
      name: name.trim(),
      email,
      location: location.trim() || "London",
      intent,
      done: true,
    });
    navigate({ to: "/intro" });
  };

  const copyDiscount = async () => {
    if (!offerCode) return;
    try {
      await navigator.clipboard.writeText(offerCode);
      toast("Code copied — nice.");
    } catch {
      toast(`Your code is ${offerCode}`);
    }
  };

  return (
    <div className="flex flex-1 flex-col px-4 pb-8 pt-6">
      <div className="grid grid-cols-5 gap-2" role="progressbar" aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1} aria-label={`Step ${step + 1} of 5`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-0.5 ${i <= step ? "bg-foreground" : "bg-muted"}`} />
        ))}
      </div>
      <img
        src={namedLogo}
        alt="NAMED Collective"
        className="mx-auto mt-8 h-16 w-auto object-contain"
      />

      {step === 0 && (
        <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); if (name.trim()) next(); }}>
          <Heading title={t("YOUR PEOPLE ARE OUT THERE.")} sub={t("Alt creatives. Real work. Cute chaos. Come find ur lot.")} />
          <label className="sr-only" htmlFor="name">Your name</label>
          <input id="name" className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
          <button className="btn btn-primary mt-3 w-full" disabled={!name.trim()}>{t("U READY ??")}</button>
          <p className="mt-auto pt-10 text-center text-sm">
            Already have an account?{" "}
            <button type="button" className="link-u min-h-11 font-semibold" onClick={() => toast("No real accounts just yet, bestie.")}>
              Log in
            </button>
          </p>
        </form>
      )}

      {step === 1 && (
        <form className="flex flex-col" onSubmit={(e) => { e.preventDefault(); if (terms && offerCode) setShowDiscount(true); }}>
          <Heading title="Create your account" sub="Choose an email and password." />
          <div className="glass mb-4 flex items-start gap-3 rounded-2xl p-3 text-left">
            <Star className="mt-0.5 size-5 shrink-0" active />
            <p className="text-sm">
              Sign up with your <strong>NAMED Collective email</strong> to get <strong>10% off</strong>.
            </p>
          </div>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" required className="field" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <label className="sr-only" htmlFor="password">Password</label>
          <input id="password" type="password" required className="field mt-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          <div className="mt-3 flex min-h-11 items-center gap-3 text-sm">
            <input id="terms" type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="size-5 accent-foreground" />
            <label htmlFor="terms">
              I accept the{" "}
              <button type="button" className="link-u" onClick={() => setShowTerms((v) => !v)} aria-expanded={showTerms}>
                Terms &amp; Conditions
              </button>
            </label>
          </div>
          {showTerms && (
            <div className="mt-2 rounded-md border border-line p-3 text-xs leading-relaxed">
              <p>· You must be <strong>18+</strong> to join the collective.</p>
              <p>· Your location is shown at <strong>neighbourhood level only</strong> — never your exact address.</p>
              <p>· Say hi in chat, or head to Instagram. Be kind.</p>
            </div>
          )}
          <button className="btn btn-primary mt-3 w-full" disabled={!terms || !password || !offerCode}>Sign up &amp; get 10% off</button>
        </form>
      )}

      {step === 2 && (
        <form className="flex flex-col" onSubmit={(e) => { e.preventDefault(); next(); }}>
          <Heading title="Where are you based?" sub="We'll show you creatives near you first." />
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <label className="sr-only" htmlFor="loc">City or postcode</label>
            <input id="loc" className="field pl-10" placeholder="City or postcode" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
          <button type="button" className="link-u mx-auto mt-2 flex min-h-11 items-center gap-1.5 text-sm" onClick={() => { setLocation("London"); toast("Found you: London (neighbourhood level only)"); }}>
            <LocateFixed className="size-4" /> Use my current location
          </button>
          <button className="btn btn-primary mt-2 w-full" disabled={!location.trim()}>Next</button>
        </form>
      )}

      {step === 3 && (
        <div className="flex flex-1 flex-col">
          <Heading title={t("NOBODY MAKES COOL STUFF ALONE.")} sub={t("Find your lot. Show them what you make. Do both. Obviously.")} />
          <Choice active={intent === "discover"} onClick={() => setIntent("discover")}>{t("Discover")}</Choice>
          <p className="mt-2 text-center text-sm text-muted-foreground">{t("Looking for ur people? Find creatives to work with or book.")}</p>
          <p className="my-3 text-center text-sm text-muted-foreground">{t("or")}</p>
          <Choice active={intent === "discovered"} onClick={() => setIntent("discovered")}>{t("Be discovered")}</Choice>
          <p className="mt-2 text-center text-sm text-muted-foreground">{t("Want eyes on ur work? Show what you make so people can find and contact you.")}</p>
          <div className="mt-3">
            <Choice active={intent === "both"} onClick={() => setIntent("both")}>{t("Both")}</Choice>
            <p className="mt-2 text-center text-sm text-muted-foreground">{t("Find ur people and get eyes on ur work.")}</p>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">{t("Pick what brings you here. You can still do both — no locking you in.")}</p>
          <button className="btn btn-primary mt-auto w-full" disabled={!intent} onClick={next}>Next</button>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col">
          <Heading title={t("SHOW US UR WEIRD.")} sub={t("Ur work. Ur obsessions. The stuff you can’t stop making.")} />
          <ProfileForm
            initial={{ ...EMPTY_PROFILE, neighbourhood: location.trim() && location.trim().toLowerCase() !== "london" ? location.trim() : "" }}
            submitLabel="Let's go"
            onSave={(p) => finish(p)}
          >
            <button type="button" className="btn btn-secondary w-full" onClick={() => finish()}>
              Skip for now
            </button>
          </ProfileForm>
        </div>
      )}

      {showDiscount && offerCode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="discount-title"
          aria-describedby="discount-description"
          className="discount-overlay fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onKeyDown={(e) => { if (e.key === "Escape") setShowDiscount(false); }}
        >
          <div className="discount-card glass w-full max-w-[365px] rounded-[28px] p-6 text-center">
            <Star className="discount-star mx-auto size-8" active />
            <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[var(--pink)]">Welcome to the collective</p>
            <h2 id="discount-title" className="mt-2 text-3xl font-bold">You’ve got 10% off</h2>
            <p id="discount-description" className="mt-2 text-sm text-muted-foreground">Your welcome code is ready.</p>
            <div className="discount-code mt-5 rounded-2xl px-4 py-4" aria-label={`Discount code ${offerCode}`}>
              <span className="text-2xl font-bold tracking-[0.18em]">{offerCode}</span>
            </div>
            <div className="mt-5 grid gap-2.5">
              <button type="button" className="btn btn-primary w-full" autoFocus onClick={() => { setShowDiscount(false); next(); }}>
                Keep going
              </button>
              <button type="button" className="btn btn-secondary w-full" onClick={copyDiscount}>
                Copy code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8 mt-12 text-center">
      <h1 className="text-2xl font-semibold leading-tight">{title}</h1>
      {sub && <p className="mt-2 text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button aria-pressed={active} onClick={onClick} className={`btn min-h-14 w-full rounded-full ${active ? "btn-primary" : "btn-secondary"}`}>
      {children}
    </button>
  );
}
