import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { 
  BookOpen, Compass, MessageSquare, Search, Send, Users, Sparkles, Link as LinkIcon, Heart, Github, Radio, Lightbulb, ShieldQuestion
} from "lucide-react";

/**
 * Single-file previewable site.
 * Tailwind + shadcn/ui + Framer Motion.
 * Replace `SITE_NAME` with your chosen name.
 */
const SITE_NAME = "*name*"; // TODO: rename site

const topics = [
  {
    icon: <Lightbulb className="w-6 h-6" />, 
    title: "Christianity and STEM",
    blurb: "See how faith and science can sit together. Real projects, clear thinking.",
  },
  {
    icon: <ShieldQuestion className="w-6 h-6" />,
    title: "Politics, Ethics, Philosophy",
    blurb: "Learn core Christian views, then test them with honest questions.",
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Open Q&A",
    blurb: "Ask anything. Respect first. Truth with grace, 1 Peter 3:15-16.",
  },
];

const articles = [
  { tag: "STEM", title: "Can faith help good science?", excerpt: "Why method, humility, and wonder matter.", read: "5 min" },
  { tag: "Ethics", title: "Human dignity in AI age", excerpt: "Image of God, privacy, bias, justice.", read: "6 min" },
  { tag: "Apologetics", title: "Did Jesus rise?", excerpt: "Sources, dates, and best arguments.", read: "7 min" },
];

const resources = [
  { name: "Book: Mere Christianity", by: "C.S. Lewis", href: "#" },
  { name: "Podcast: Unbelievable?", by: "Premier", href: "#" },
  { name: "Course: Alpha Youth", by: "Alpha", href: "#" },
  { name: "Interview: Faith x Physics", by: "Live", href: "#" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Mission />
        <Discussion />
        <ContentHub />
        <Resources />
        <YouthFinder />
        <FAQ />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <a href="#top" className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          <span className="font-semibold tracking-tight">{SITE_NAME}</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#mission" className="hover:opacity-80">Mission</a>
          <a href="#discussion" className="hover:opacity-80">Topics</a>
          <a href="#content" className="hover:opacity-80">Articles</a>
          <a href="#resources" className="hover:opacity-80">Resources</a>
          <a href="#finder" className="hover:opacity-80">Youth finder</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="outline" className="rounded-2xl">
            <a href="#join">Join</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="py-12 sm:py-18 lg:py-24" id="top">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            A clear space for youth to question, learn, and grow in Christ.
          </h1>
          <p className="mt-4 text-slate-700">
            We welcome all views. We give reasons with gentleness and respect, 1 Peter 3:15-16, and we go with the Great Commission, Matthew 28:16-20.
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild className="rounded-2xl">
              <a href="#discussion"><BookOpen className="w-4 h-4 mr-2" /> Explore topics</a>
            </Button>
            <Button asChild variant="outline" className="rounded-2xl">
              <a href="#finder"><Users className="w-4 h-4 mr-2" /> Find local youth</a>
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary">Open to all beliefs</Badge>
            <Badge variant="secondary">Evidence-based</Badge>
            <Badge variant="secondary">Kind speech</Badge>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="aspect-video rounded-2xl bg-slate-100 border flex items-center justify-center">
            <div className="text-center p-6">
              <Radio className="mx-auto mb-3" />
              <p className="font-medium">Interviews and live Q&A coming soon</p>
              <p className="text-sm text-slate-600">Short, sharp, useful.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="py-12">
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Why {SITE_NAME}?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-slate-700">
            <p>Young years shape worldviews. We serve youth with a clear Christian voice in today’s world.</p>
            <p>{SITE_NAME} gives you an easy space to explore faith in modern life.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>How we do it</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-700 space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li>Open, informed discussions</li>
              <li>Articles and interviews on what you ask</li>
              <li>Links to trusted groups and tools</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Who it’s for</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-700 space-y-2">
            <p>Youth from any belief. Honest questions. Respect first. No cheap shots.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Discussion() {
  return (
    <section id="discussion" className="py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Topics</h2>
        <a href="#content" className="text-sm underline">See articles</a>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {topics.map((t, i) => (
          <Card key={i} className="rounded-2xl">
            <CardHeader className="flex flex-row items-center gap-3">
              {t.icon}
              <CardTitle className="text-lg">{t.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-700">{t.blurb}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ContentHub() {
  return (
    <section id="content" className="py-12">
      <h2 className="text-2xl font-bold tracking-tight mb-6">Articles and interviews</h2>
      <Tabs defaultValue="articles">
        <TabsList className="rounded-2xl">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="interviews">Interviews</TabsTrigger>
        </TabsList>
        <TabsContent value="articles" className="mt-6">
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{a.tag}</Badge>
                    <span className="text-xs text-slate-500">{a.read} read</span>
                  </div>
                  <CardTitle className="text-lg mt-2">{a.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-700">{a.excerpt}</CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="interviews" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {[1,2].map((i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg">Live: Youth questions on faith and science</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-slate-700">Short, focused talks, then audience Q&A.</p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Live</Badge>
                    <Badge variant="secondary">Recording later</Badge>
                  </div>
                  <Button className="rounded-2xl" variant="outline"><Send className="w-4 h-4 mr-2" /> Submit a question</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}

function Resources() {
  return (
    <section id="resources" className="py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Resources and communities</h2>
        <a href="#finder" className="text-sm underline">Try the youth finder</a>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((r, i) => (
          <Card key={i} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><LinkIcon className="w-4 h-4" /> {r.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-700">
              <p className="text-sm mb-3">by {r.by}</p>
              <Button asChild variant="outline" className="rounded-2xl w-full">
                <a href={r.href}>Open</a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function YouthFinder() {
  return (
    <section id="finder" className="py-12">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Personalised youth finder</h2>
          <p className="text-slate-700 mb-4">Tell us where you are and what you want. We will point you to safe, present communities online and near you.</p>
          <ul className="list-disc pl-5 text-slate-700 space-y-1">
            <li>Church youth groups by suburb or city</li>
            <li>Online groups with clear rules and live hosts</li>
            <li>Upcoming events, camps, and socials</li>
          </ul>
        </div>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg">Find your group</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-3">
              <div>
                <label className="text-sm">Your suburb or city</label>
                <Input placeholder="e.g., Parramatta" />
              </div>
              <div>
                <label className="text-sm">Age</label>
                <Input type="number" placeholder="15" />
              </div>
              <div>
                <label className="text-sm">What are you after?</label>
                <Textarea placeholder="e.g., weekly youth, study group, online Q&A" />
              </div>
              <Button className="rounded-2xl w-full" type="button">
                <Search className="w-4 h-4 mr-2" /> Search
              </Button>
              <p className="text-xs text-slate-500">We keep your data private. We send only what is needed to match you.</p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold tracking-tight mb-6">FAQ</h2>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Is this for non‑Christians too?</AccordionTrigger>
          <AccordionContent>Yes. Bring your real questions. We listen. We answer with grace and reasons.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How do you keep discussion healthy?</AccordionTrigger>
          <AccordionContent>Clear rules. Kind tone. Sources. Hosts to guide. Slow down when heat rises.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I suggest a topic?</AccordionTrigger>
          <AccordionContent>Yes. Use the form below or email us. Most interviews come from user requests.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

function CTA() {
  return (
    <section id="join" className="py-12">
      <Card className="rounded-2xl">
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Join early access</h3>
            <p className="text-slate-700 mt-1">Get updates, pilot invites, and the first articles.</p>
          </div>
          <form className="flex w-full md:w-auto gap-3">
            <Input type="email" placeholder="you@email.com" className="w-full md:w-80" />
            <Button className="rounded-2xl" type="button">Sign up</Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="flex items-center gap-2"><Heart className="w-4 h-4" /> Built for youth who seek truth.</p>
          <div className="flex items-center gap-4">
            <a className="underline" href="#">Contact</a>
            <a className="underline" href="#">Code of conduct</a>
            <a className="underline" href="#">Privacy</a>
            <a className="underline flex items-center gap-1" href="#"><Github className="w-4 h-4" /> GitHub</a>
          </div>
        </div>
        <p className="mt-6">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
