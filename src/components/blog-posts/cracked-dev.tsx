"use client";
/* eslint-disable react/no-unescaped-entities */

import { Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { GalleryImage, GalleryVideo } from "@/components/gallery";

// Helper component for text highlighting
const Highlight = ({ children }: { children: React.ReactNode }) => {
  return <span className="text-primary font-semibold">{children}</span>;
};

// Helper component for copyable text
const CopyableText = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-muted/50 border border-border rounded-lg p-4 my-4">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-2 rounded-md hover:bg-muted transition-colors"
        aria-label={copied ? "Copied" : "Copy to clipboard"}
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      <code className="text-sm pr-10 block">{text}</code>
    </div>
  );
};

type ColdEmailTip = {
  rule: string;
  reason: string;
};

const coldEmailTips: ColdEmailTip[] = [
  { rule: "Write 25-50 words", reason: "65% more replies than a 125-word email" },
  { rule: "Stay under 75 words", reason: "readers scan an email for 11 seconds on average" },
  { rule: "Write at a 3rd to 5th grade reading level", reason: "67% more replies" },
  { rule: "Use 1-2 sentence paragraphs", reason: "first opens are 8x more likely on a phone" },
  { rule: "Lead with an observation", reason: "show them the email is written for them" },
  { rule: "Turn your research into a hypothesis", reason: "tie it to the problem you solve" },
  { rule: "Double-check your research", reason: "wrong facts make the email feel disingenuous" },
  { rule: "Focus on their problem", reason: "your buyer doesn't care about you" },
  { rule: "Use a relevant customer story", reason: "similar size, industry, and problem" },
  { rule: "Don't ask for the meeting", reason: "the only goal of a cold email is a reply" },
  { rule: "Make your question easy to answer", reason: "skip open-ended questions" },
  { rule: "Use hedge words", reason: "\"might,\" \"seems,\" and \"could\" invite a reply" },
  { rule: "Drop the \"did you know\" stats", reason: "informative tones destroy reply rates" },
  { rule: "Make one ask", reason: "multiple asks are on Lavender's \"not working\" list" },
  { rule: "Lead with outcomes for execs", reason: "revenue, cost, or risk" },
  { rule: "Keep subject lines to 1-3 words", reason: "boring is best" },
  { rule: "Make the subject line sound internal", reason: "no verbs, numbers, questions, or first names" },
  { rule: "Cut the clichés", reason: "\"I hope this finds you well\" wastes your preview text" },
  { rule: "Leave out images and links", reason: "they hurt deliverability" },
  { rule: "Send 50 cold emails a day or fewer", reason: "and space them out" },
];

export function CrackedReactDev() {
  return (
    <div className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none">
      <p>
        Want to become an absolute <Highlight>beast</Highlight>{" "}
        at React development? This is my curated collection of tools, workflows,
        and
        resources that&apos;ll transform you from a regular dev into a{" "}
        <Highlight>cracked</Highlight> one.
      </p>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">Design Resources</h3>

      <h4>Design Systems Theory</h4>
      <p>Learn the principles behind great design systems:</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://designsystems.surf"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Design Systems Surf
          </Link>
          {" - Comprehensive design systems resource"}
        </li>
        <li>
          <Link
            href="https://www.loftlyy.com/en"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Loftlyy
          </Link>
          {" - Discover real-world brand identities. Curated database of logos, color palettes, typography, and brand guidelines from 37+ major brands"}
        </li>
        <li>
          <Link
            href="https://ipaslogo.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            IP as Logo
          </Link>
          {" — turn any public IP into a unique generative logo. Skill: "}
          <Link
            href="https://github.com/s1dashu/ip-as-logo-skill"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            s1dashu/ip-as-logo-skill
          </Link>
        </li>
      </ul>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/ipaslogo.jpg"
          alt="IP as Logo — Claude Code skill generating logos from public IPs"
          width={1600}
          height={1033}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://before.click/?view=icons"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Before Click
          </Link>
          {" - Browse curated App Store screenshots from the best designed iOS apps and icons"}
        </li>
        <li>
          <Link
            href="https://www.arlan.me/vault"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Arlan&apos;s Vault
          </Link>
          {" - A curated vault of beautifully crafted UI interactions and product inspiration (Dia Browser, Figma, and more) — a goldmine for studying micro-interactions"}
        </li>
        <li>
          <Link
            href="https://collectui.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            CollectUI
          </Link>
          {" - Daily UI design inspiration organized by category (sign-up forms, checkout, dashboards, 404s) — hand-picked from thousands of Dribbble shots when you need a reference for a specific screen"}
        </li>
        <li>
          <Link
            href="https://www.launchvideo.com/directory"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Global Launch Directory
          </Link>
          {
            " - Reference library of product launches on X — browse by category, stage, format, and views. Study how the best launches look and land"
          }
        </li>
        <li>
          <Link
            href="https://motionvideo.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            MotionVideo
          </Link>
          {
            " - Gallery of AI-made motion videos with the prompts and skills behind them. Browse product UI, kinetic typography, charts, and diagrams for launch-video inspiration"
          }
        </li>
        <li>
          <Link
            href="https://builtbydesigners.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Built by Designers
          </Link>
          {
            " - Curated collection of apps, tools, websites, and experiments designed, built, and shipped by designers. Proof that design-to-product is a solo sport now. By Juliette and Phil"
          }
        </li>
      </ul>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/dia_vault.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <h4>CSS Design Experts</h4>
      <p>
        These writers deeply understand <Highlight>CSS</Highlight> and web design at a craft level:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.userinterface.wiki/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            User Interface Wiki
          </Link>
          {" - Deep dives into interface design patterns and CSS techniques"}
        </li>
        <li>
          <Link
            href="https://jakub.kr/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Jakub.kr
          </Link>
          {" - Jakub's writing on CSS, design systems, and crafting beautiful web interfaces"}
        </li>
        <li>
          <Link
            href="https://davidumoru.me/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            David Umoru
          </Link>
          {" - Clean, tasteful portfolio with great CSS craft"}
        </li>
        <li>
          <Link
            href="https://www.fuma-nama.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fuma Nama
          </Link>
          {" - Elegant dev portfolio with polished design and smooth interactions"}
        </li>
        <li>
          <Link
            href="https://craft.gustavofior.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Craft by Gustavo Fior
          </Link>
          {" - A design engineering collection: short, punchy notes on typography (optical alignment, tabular numbers), color (OKLCH, noise, shadows), layout (nested border radius, hit areas, squircles), motion (easings, stagger, interruptibility, hover restraint), interface sound, and living charts. Tricks and ideas, not an exhaustive reference \u2014 open-source and installable as a skill"}
        </li>
      </ul>

      <h4>Website Backgrounds</h4>
      <p>
        Creating stunning backgrounds is crucial for that{" "}
        <Highlight>polished</Highlight> look:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://patterncraft.fun/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            PatternCraft
          </Link>
          {" - Beautiful patterns for modern web design"}
        </li>
        <li>
          <Link
            href="https://photogradient.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            PhotoGradient
          </Link>
          {" - Gorgeous gradient backgrounds"}
        </li>
        <li>
          <Link
            href="https://ascii.0xbalance.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ASCII Patterns
          </Link>
          {" - Dynamic ASCII patterns for unique backgrounds"}
        </li>
        <li>
          <Link
            href="https://bg-layers.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            BG Layers
          </Link>
          {" - CSS background layer generator"}
        </li>
        <li>
          <Link
            href="https://nucleoapp.com/svg-patterns/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Nucleo SVG Patterns
          </Link>
          {" - Free generator for seamless SVG background patterns — tweak colors, scale, and spacing, then copy the SVG"}
        </li>
        <li>
          <Link
            href="https://shaders.paper.design/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Paper Shaders
          </Link>
          {" - Ultra-fast, zero-dependency shader effects for the web — animated gradients, noise, and distortions you can drop straight into a page"}
        </li>
        <li>
          <Link
            href="https://shaders.evilrabbit.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Evil Rabbit Shaders
          </Link>
          {
            " - Series of shaders by Evil Rabbit: chrome, metal, glares, dither, particles, ripples, ASCII, lines, plus a liquid gold with rainbow edges. Upload your own SVG and watch it get treated"
          }
        </li>
        <li>
          <Link
            href="https://cutting-mat-generator.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cutting Mat BG Generator
          </Link>
          {
            " - Fully customizable SVG cutting mat for backgrounds and wallpapers. Size, units, grid opacity, edge ticks, radius and angle guides, typography, nine color presets. By "
          }
          <Link
            href="https://x.com/marijanapav"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @marijanapav
          </Link>
                </li>
        <li>
          <Link
            href="https://www.gradientool.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Gradientool
          </Link>
          {
            " - Gradient graphics studio with linear, radial, and orbit layouts, pyramid/V/wave/noise shapes, relief and grain, 3D depth, duotone, layers with blend modes, and animation. Exports PNG/JPG up to 8K, MP4, or code. By "
          }
          <Link
            href="https://x.com/leobenzoni"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @leobenzoni
          </Link>
          {" (demo below)"}
        </li>
        <li>
          <Link
            href="https://gridplayground.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Grid Playground
          </Link>
          {
            " - Animated dot-grid generator built from stacked layers. Each layer picks a shape (dot, triangle, rectangle, rounded square, rounded star, binary or ASCII), a noise mode that decides which cells light up (random, smooth noise, fractal, snakes, connected blobs, drift, gradient or image), a region, and its own size, gap, density, threshold, speed, fill and stroke. Seeds and saved presets make a look repeatable. Exports a standalone HTML file, a React component, or a PNG at any size with an optional transparent background. The whole app is a single 45 KB HTML page (screenshot below)"
          }
        </li>
      </ul>

      <p className="mt-4">
        <Link
          href="https://www.gradientool.com/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Gradientool
        </Link>
        {" in action:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/gradientool_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p className="mt-4">
        <Link
          href="https://gridplayground.com/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Grid Playground
        </Link>
        {" with the Night bloom preset:"}
      </p>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/grid_playground_night_bloom.webp"
          alt="Grid Playground's Night bloom preset: three rounded-square bloom layers in purple, teal and yellow over a pollen dot layer, with the layer settings panel open"
          width={2000}
          height={1273}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>

      <h4>Thumbnail & Visual Tools</h4>
      <p>Create eye-catching thumbnails and visuals:</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://xeet-rs.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            xeet
          </Link>
          {" - "}
          <Highlight>X posts rendered to PNG without a browser</Highlight>
          {
            ". Paste an x.com link and get back a Retina PNG that matches what Chrome shows on x.com: same line breaks, emoji, fallback fonts and \"Show more\" cut. Instead of booting headless Chromium for a screenshot, it reimplements X's client rules, Blink and HarfBuzz text layout and the flexbox geometry in safe Rust, compiled to WebAssembly. A text post renders in about 3 ms, and it covers timeline and detail views on web and iOS, quotes, polls, carousels, video posters and CJK/RTL text. Great for thumbnails, decks and docs. Apache-2.0, by "
          }
          <Link
            href="https://x.com/rauchg"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @rauchg
          </Link>
          {" ("}
          <Link
            href="https://github.com/rauchg/xeet"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">npm i -g @xeet/cli</code>
          {" or "}
          <code className="bg-muted px-2 py-1 rounded text-sm">npm i @xeet/core</code>
        </li>
      </ul>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/xeet_examples.webp"
          alt="xeet playground rendering jack's first post (x.com/jack/status/20) as timeline and detail PNGs"
          width={2000}
          height={777}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://x.com/adityaships/status/1960187782414098892?s=46"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Text Between Background & Subject Tool
          </Link>
          {" - Perfect for thumbnail text layering"}
        </li>
        <li>
          <Link
            href="https://studio.neato.fun/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Neato Studio
          </Link>
          {" - Generative design tools for creating unique visuals, patterns, and effects"}
        </li>
        <li>
          <Link
            href="https://dither.floriankiem.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Dither Plugin
          </Link>
          {
            " - The easiest way to add dither effects on the web. The dither plugin for TailwindCSS is adding a dither effect to your elements by using simple CSS filters. The plugin is free to use and open-source."
          }
        </li>
        <li>
          <Link
            href="https://asc11.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ASC11
          </Link>
          {" - ASCII art editor that animates images, videos, and live cam. Preview with HTML and export to JS"}
        </li>
        <li>
          <Link
            href="https://efecto.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Efecto
          </Link>
          {" - ASCII dither effect generator for creating unique retro-style visuals"}
        </li>
        <li>
          <Link
            href="https://grainrad.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GrainRad
          </Link>
          {" - ASCII art style generator for creating textured, grainy visual effects"}
        </li>
        <li>
          <Link
            href="https://yourascii.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Your ASCII
          </Link>
          {" - Turn any image into ASCII art"}
        </li>
        <li>
          <Link
            href="https://asciinator.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ASCIInator
          </Link>
          {
            " - The cleanest ASCII art generator. Tune character ramps, density, sampling, tone, and color mode (mono, multi, original), then export to PNG, SVG, TXT, HTML, JSON, or ANSI at up to 6x. Everything runs in the browser, nothing uploaded. Free, by Juliette ("
          }
          <Link
            href="https://x.com/shedsgns"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @shedsgns
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://ascii.krackeddevs.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ASCII by KrackedDevs
          </Link>
          {" - A text-native generative art instrument where everything is characters. A phosphor-green CRT terminal that renders glyphs instead of pixels"}
        </li>
        <li>
          <Link
            href="https://fluideffects.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fluid Effects
          </Link>
          {" - Interactive fluid simulation effects for the web"}
        </li>
        <li>
          <Link
            href="https://fluid.krackeddevs.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fluid
          </Link>
          {" - Premium generative art, rendered live in your browser"}
        </li>
        <li>
          <Link
            href="https://valessa.riotters.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Valessa
          </Link>
          {" - Drop in an SVG and get 3D glass back in a second, right in your browser. No installs, fully free"}
        </li>
        <li>
          <Link
            href="https://lego-pixellation.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Lego Pixellation
          </Link>
          {" - Convert images into legofied versions with pixel art aesthetic ("}
          <Link
            href="https://github.com/rock-biter/lego-pixellation"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {", "}
          <Link
            href="https://x.com/__rockbiter/status/1984919825072664586"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Tweet
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://github.com/z3lka/cool-pixelation-effect"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cool Pixelation Effect
          </Link>
          {" - A zero-dependency HTML/CSS/JS experiment that renders an image as animated pixel particles. Hovering pushes nearby pixels away from their positions, then eases them back into place"}
        </li>
        <li>
          <Link
            href="https://cmyk.danielpetho.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            CMYK Emulator
          </Link>
          {
            " - Web-based CMYK print emulator with pre-filter settings, blur, antialiasing, and MP4 recording (works on mobile too)"
          }
        </li>
        <li>
          <Link
            href="https://postspark.app/templates"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            PostSpark
          </Link>
          {
            " - Quickly create eye-catching screenshot mockups for social media with customizable templates"
          }
        </li>
        <li>
          <Link
            href="https://app.bigforge.net/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            BigForge
          </Link>
          {" - Photoshop for making memes"}
        </li>
        <li>
          <Link
            href="https://www.ultramock.io/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            UltraMock
          </Link>
          {" - Create beautiful UI mockups"}
        </li>
        <li>
          <Link
            href="https://www.gameuidatabase.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Game UI Database
          </Link>
          {" - Massive collection of game UI references and assets"}
        </li>
        <li>
          <Link
            href="https://morflax.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Morflax
          </Link>
          {" - Browser-based 3D mockup & motion studio. Turn SVGs or text into animated 3D, drop your UI onto device mockups, export up to 4K — no 3D software required"}
        </li>
        <li>
          <Link
            href="https://bg0.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            BG0
          </Link>
          {
            " - Local-in-browser background remover. Drop a photo, get a transparent PNG. BiRefNet on WebGPU (WASM fallback) — nothing is uploaded. Apache 2.0, plus "
          }
          <code className="bg-muted px-2 py-1 rounded text-sm">
            @bg0/browser
          </code>
          {" if you want the same engine in your own app ("}
          <Link
            href="https://github.com/opencoredev/bg0"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://artkit.cc/baby-track"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            BabyTrack (Artkit)
          </Link>
          {
            " - Blob-tracking visual effects in the browser: the surveillance-footage look with bounding boxes, IDs, and trails on whatever moves in your clip. Part of Artkit, a suite of browser tools for images, motion, and web graphics (demo below)"
          }
        </li>
        <li>
          <Link
            href="https://cotool-dither.vercel.app"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Dither (cotool)
          </Link>
          {
            " - Dot dither SVG generator. Drop an image, get a vector halftone you can scale forever (demo below)"
          }
        </li>
        <li>
          <Link
            href="https://brand-generator.stoyanov.works/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Brand Assets Generator
          </Link>
          {
            " - Yordan Stoyanov's personal tool for composed brand imagery: circle-mapping experiments, drawing studio, geo-generator, and hero compositions. The technical-drawing-over-photo look, generated (example below)"
          }
        </li>
        <li>
          <Link
            href="https://particles.casberry.in"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            AI Particle Simulator
          </Link>
          {
            " - Real-time 3D swarm of 20,000+ particles in Three.js. Presets, a live code editor, or paste a prompt into your LLM and drop the generated behavior in. Feeds on images, video, GLB/OBJ/PLY, drawings, and text. Exports vanilla/React/Three.js code, PLY/GLB/OBJ, or 4K wallpapers. Hand-gesture controls via webcam. By Casberry India "
          }
          <Link
            href="https://x.com/Eswarprasaath_"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @Eswarprasaath_
          </Link>
          {" (demo below)"}
        </li>
        <li>
          <Link
            href="https://geometric-art.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GEOMETRIC
          </Link>
          {
            " - Turns photos and video into geometric line art in the browser: Sobel contours, Delaunay triangulation, topographic lines, flow engraving, dithering, face-mesh topology, and audio-reactive motion. EASY mode for presets, PRO for the full control surface. Exports PNG stills or MP4/WEBM with Reels and X presets, and every frame is processed on-device — nothing uploaded. Japanese UI, by SHINICHI "
          }
          <Link
            href="https://www.instagram.com/shinichi_sisberry/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @shinichi_sisberry
          </Link>
        </li>
      </ul>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/morflax_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p className="mt-4">
        <Link
          href="https://artkit.cc/baby-track"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          BabyTrack
        </Link>
        {" blob tracking:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/artkit_babytrack_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>
      <p className="mt-4">
        <Link
          href="https://cotool-dither.vercel.app"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Dither
        </Link>
        {" dot-dither SVG output:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/cotool_dither_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>
      <p className="mt-4">
        <Link
          href="https://brand-generator.stoyanov.works/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Brand Assets Generator
        </Link>
        {" output by Yordan Stoyanov:"}
      </p>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/brand_generator_stoyanov.webp"
          alt="Brand Assets Generator output by Yordan Stoyanov — X-ray flower with circle-mapping coordinates overlaid"
          width={1200}
          height={1600}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>
      <p className="mt-4">
        <Link
          href="https://particles.casberry.in"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          AI Particle Simulator
        </Link>
        {" swarm:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/casberry_particles_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <h4>Archival Footage</h4>
      <p>
        Public-domain film, cut into shots and searchable in plain English —
        free b-roll for launch videos, landing pages, and thumbnails:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.movingimagearchive.com/collection/technology"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Moving Image Archive — Technology
          </Link>
          {
            " - 1,000 shots pulled from 331 public-domain films tracing the history of human technology: computing, robotics, cameras, recorded sound, industrial machines, space and flight, everyday inventions. Describe the shot you want (\"computer workers\") and it finds it; every clip downloads as MP4, free to reuse. Built by Cova, designed by Jean"
          }
        </li>
      </ul>

      <h4>Component Libraries</h4>
      <p>
        Why reinvent the wheel? Use these <Highlight>premium</Highlight>{" "}
        component libraries:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://uiarc.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Arc UI
          </Link>
          {" - "}
          <Highlight>The most complete UI library for end-to-end product design</Highlight>
          {
            ". 237 animated React components and 138 blocks on shadcn and Next.js: the everyday pieces (command palette, dialogs, date picker, toast stack, tables) plus full flows and the hard stuff (revenue globe, horizon and choropleth charts, kanban, a streaming AI chat with reasoning and tools). Keyboard support and reduced motion built in. 120 components and 22 blocks are free; Pro is $249 once. Every component has a Markdown page, there's an llms.txt, and an MCP server lets Claude Code, Cursor, or Codex install components for you. By "
          }
          <Link
            href="https://x.com/eliakuratli"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @eliakuratli
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx shadcn@latest add @uiarc/button
          </code>
          {" or "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            claude mcp add --transport http arc https://uiarc.dev/api/mcp
          </code>
          {". Worth grabbing from the free tier: the "}
          <Link
            href="https://uiarc.dev/components/textarea"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Textarea
          </Link>
          {
            ", with drag-to-resize, a real label, helper and error text that animate in, and character counts that roll their digits as they change. Install: "
          }
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx shadcn@latest add @uiarc/textarea
          </code>
        </li>
        <li>
          <Link
            href="https://canvasui.dev/components"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Canvas UI
          </Link>
          {" - "}
          <Highlight>Tasteful html-in-canvas components</Highlight>
          {
            ". 35 creative effects that run over real HTML: liquid, glass, shatter, cloth, VHS, ASCII, flame wrap, glyph rain, decrypt reveal. Ships for React, Vue, Svelte, Solid and Preact, with WebGPU variants. Some effects use Chrome's new HTML-in-Canvas API (flag or origin trial) and fall back to plain HTML elsewhere. By "
          }
          <Link
            href="https://x.com/davidhaz"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @davidhaz
          </Link>
          {", the React Bits guy. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx shadcn@latest add @canvas-ui/liquid-react
          </code>
        </li>
        <li>
          <Link
            href="https://feralui.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            FeralUI
          </Link>
          {" - "}
          <Highlight>Playful, physics-driven React elements</Highlight>
          {". Each one is its own MIT npm package, not a kit: "}
          <Link
            href="https://github.com/mortspace/playcaptcha"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            PlayCaptcha
          </Link>
          {" (a claw-machine human check: grab the right toy to pass), "}
          <Link
            href="https://github.com/mortspace/pullcord"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Pullcord
          </Link>
          {" (a ceiling pull-cord on a real Verlet rope), "}
          <Link
            href="https://github.com/mortspace/feral-blob"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            feral-blob
          </Link>
          {" (a jelly-blob mascot with moods, idle wobble and poke reactions), "}
          <Link
            href="https://github.com/mortspace/fur"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            fur
          </Link>
          {" (pettable fur for any shape, drawn strand by strand on canvas), "}
          <Link
            href="https://github.com/mortspace/stamp"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Stamp
          </Link>
          {" (a date picker shaped like a desk stamp) and "}
          <Link
            href="https://github.com/mortspace/animaps"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            AniMaps
          </Link>
          {" (animated travel route maps). By Sarthak Navalekar ("}
          <Link
            href="https://x.com/SolutionB2u"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @SolutionB2u
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">npm install playcaptcha</code>
        </li>
        <li>
          <Link
            href="https://glimm.dev"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            glimm
          </Link>
          {" - "}
          <Highlight>Shader-driven page transitions for React and Next.js</Highlight>
          {
            ". A WebGL band sweeps across the screen on a route change (or any state change you pick) and reveals the new view behind it. About 11 KB, zero runtime deps, and the WebGL context is only created on the first sweep. 0.4 adds HTML-in-Canvas support so the sweep can interact with your actual page content in Chrome, GlimmScope to run the sweep on a whole page, one section or a single card, edge-aware fades for sweeps inside a container, a new default palette, and an agent skill that sets it up for you. MIT, by "
          }
          <Link
            href="https://x.com/nomandsign"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @nomandsign
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm i glimm
          </code>
          {" or let your agent do it: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add nomanjack/glimm-skill
          </code>
        </li>
        <li>
          <Link
            href="https://kamran.fyi/glyph-avatar/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            glyph-avatar
          </Link>
          {" - "}
          <Highlight>Turn any text into an avatar</Highlight>
          {
            ". Seeded geometric SVGs, so the same text always gets the same avatar, with no images to store or serve. Zero dependencies, plus React components and a ready-made avatar picker. MIT, by "
          }
          <Link
            href="https://kamranahmed.se"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Kamran Ahmed
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm install glyph-avatar
          </code>
        </li>
        <li>
          <Link
            href="https://ramka.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ramka
          </Link>
          {" - "}
          <Highlight>The lightbox for React</Highlight>
          {
            ". Unstyled, accessible primitives (Trigger, Slides, Zoom, Captions, Thumbnails, Counter) built on native scrolling and View Transitions, so a thumbnail morphs straight into the lightbox instead of fading in. Pinch, double-tap, and ctrl+scroll zoom at the cursor, elastic pull-to-dismiss that stays aware of zoom and in-flight swipes, RTL, and a focus-trapped dialog with reduced motion. Handles photos, video, 3D models, or any React content, plus srcset and Next.js Image. Zero runtime deps, about 19 KB gzipped for a full gallery, and the API is modeled on Radix and Base UI so it sits right in a shadcn codebase. Already powering galleries at Mintlify, Whop, and Paper. MIT, by "
          }
          <Link
            href="https://x.com/artur_bien"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @artur_bien
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            pnpm add @ramka/react
          </code>
          {" ("}
          <Link
            href="https://github.com/arturbien/ramka"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {", "}
          <Link
            href="https://x.com/artur_bien/status/2119827345481535743"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Tweet
          </Link>
          {") (demo below)"}
        </li>
      </ul>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/ramka_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.npmjs.com/package/cmdk"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            cmdk
          </Link>
          {" - Fast, unstyled, composable command menu (⌘K) for React. Created by Paco Coursey, maintained by "}
          <Link
            href="https://benji.org/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Benji
          </Link>
          {" ("}
          <Link
            href="https://x.com/benjitaylor"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @benjitaylor
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://benji.org/liveline"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Liveline
          </Link>
          {" - "}
          <Highlight>Real-time animated line charts for React</Highlight>
          {
            ". Polymarket-style live charts in a single <canvas> with zero dependencies beyond React 18. The line glides as new points stream in, with momentum arrows, a 60fps value overlay, time windows, reference lines, orderbook bid/ask labels, a candlestick toggle, multi-series, loading and paused states, and theming from one CSS colour. There's also an opt-in degen mode with chart shake and particles. MIT, by "
          }
          <Link
            href="https://x.com/benjitaylor"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @benjitaylor
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm i liveline
          </code>
        </li>
        <li>
          <Link
            href="https://www.beui.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            beUI
          </Link>
          {" ("}
          <Link
            href="https://x.com/saurra3h/status/2066622271624548521"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @saurra3h
          </Link>
          {") - Open-source motion components for React, built on Tailwind 4 + React 19 with spring-based Framer Motion animations. 15+ copy-paste components and blocks (tabs, tooltips, command palettes, dynamic islands). The "}
          <Highlight>theme toggle is the best one</Highlight>
          {" — a full-page clip-path reveal via the View Transition API, with rectangle, circle, and circle-blur variants (demo below)"}
        </li>
        <li>
          <Link
            href="https://www.fancycomponents.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fancy Components
          </Link>
          {
            " - Growing library of ready-to-use React components & microinteractions. Free & open source"
          }
        </li>
        <li>
          <Link
            href="https://canvasui.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Canvas UI
          </Link>
          {
            " - Open-source html-in-canvas & WebGL components (particle reveal, liquid, glass, VHS, and more). React, Vue, Svelte, or vanilla — copy-paste via shadcn CLI"
          }
        </li>
        <li>
          <Link
            href="https://www.obsidianui.dev/components"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ObsidianUI
          </Link>
          {
            " - \"Design less. Ship better.\" 40+ animated React components built with Tailwind plus Motion, GSAP, canvas, or WebGL depending on what the effect needs \u2014 cursor trails (rope, butterfly, magnetic image), scroll stacks and parallax galleries, text reveals, pixelated carousels, and 3D book flips. MIT licensed, installs via shadcn-style registry JSON, and ships CLI + MCP tooling so agents can pull components directly"
          }
        </li>
        <li>
          <Link
            href="https://rareformlabs.github.io/thinking-orbs/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Thinking Orbs
          </Link>
          {
            " - Dotted thought-orb loading indicators for AI & agent UIs. Six hand-tuned states — working, searching, solving, listening, composing, shaping — each shipped at two purpose-tuned sizes (64 for chat-avatar scale, 20 for inline text) with their own dot count and speed rather than a scale factor. Plain 2D canvas arcs, no WebGL and no filters, so it paints the same pixels in Chrome, Safari and Firefox. Theme resolves automatically from a data-theme ancestor or prefers-color-scheme, prefers-reduced-motion gets a static frame, and every instance pauses offscreen or on a hidden tab off one shared clock. Vue 3 only, MIT"
          }
        </li>
        <li>
          <Link
            href="https://threeui.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ThreeUI
          </Link>
          {
            " - Three.js components and interactive shaders for the web"
          }
        </li>
        <li>
          <Link
            href="https://21st.dev/home"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            21st Demo
          </Link>
          {" - Modern component showcase"}
        </li>
        <li>
          <Link
            href="https://www.shadcnui-blocks.com/components/avatar"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Shadcn UI Blocks
          </Link>
          {" - Production-ready components"}
        </li>
        <li>
          <Link
            href="https://chanhdai.com/components"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ChanhDai Components
          </Link>
          {" - Pixel-perfect, uniquely crafted components"}
        </li>
        <li>
          <Link
            href="https://www.rege-dev.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Rege
          </Link>
          {
            " - Deep-dive demos of bleeding-edge web platform features: view transitions, scroll-state queries, light-dark() theming, progressive blur headers. By "
          }
          <Link
            href="https://x.com/rege_dev"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @rege_dev
          </Link>
        </li>
        <li>
          <Link
            href="https://www.devl.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Devl.dev
          </Link>
          {" - 158 design experiments, two years deep. Built on coss-ui with raw CSS, shaders, weird SVGs, and the odd canvas thrown in"}
        </li>
        <li>
          <Link
            href="https://reactbits.dev/text-animations/falling-text"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            React Bits
          </Link>
          {" - Stunning text animations and effects"}
        </li>
        <li>
          <Link
            href="https://animejs.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Anime.js
          </Link>
          {
            " - Powerful JavaScript animation library for creating smooth, complex animations"
          }
        </li>
        <li>
          <Link
            href="https://micro.bossadizenith.me/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Micro Interactions
          </Link>
          {" - Beautiful, modern, responsive micro interactions optimized for performance and UX"}
        </li>
        <li>
          <Link
            href="https://amicro.vercel.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Amicro
          </Link>
          {
            " - Curated library of premium micro-interactions and transition components. Built with React and Motion"
          }
        </li>
        <li>
          <Link
            href="https://cuelume-site.pages.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cuelume
          </Link>
          {
            " - Tiny interaction sounds that make interfaces feel alive. Synthesizes every cue live with Web Audio — no files, no runtime deps. v0.1.0, 10 cues, bind via data-cuelume-* attributes or play() imperatively"
          }
        </li>
        <li>
          <Link
            href="https://motion-core.dev/docs/introduction"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Motion Core
          </Link>
          {" - Lightweight animation component library"}
        </li>
        <li>
          <Link
            href="https://easemaster.satisui.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Ease Master
          </Link>
          {" - Animation easing curve visualizer and generator for JavaScript"}
        </li>
        <li>
          <Link
            href="https://loading-ui.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Loading UI
          </Link>
          {" - Huge gallery of copy-paste loading spinners and skeleton states"}
        </li>
        <li>
          <Link
            href="https://dotmatrix.zzzzshawn.cloud/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Dotmatrix
          </Link>
          {" - 55+ free, open-source loaders built with React, TypeScript, Tailwind, and shadcn. Install one, copy the code, make it yours"}
        </li>
        <li>
          <Link
            href="https://muload.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Muload
          </Link>
          {" - 38 specialized loading animations designed for AI apps — token streaming, attention flow, and more"}
        </li>
        <li>
          <Link
            href="https://generativeloaders.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Generative Loaders
          </Link>
          {
            " - Text, inline, and image loaders for React (decode, typewriter, terminal, dissolve, and more). npm install generative-loaders"
          }
        </li>
        <li>
          <Link
            href="https://transitions.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Transitions.dev
          </Link>
          {" - Collection of the most essential transitions for web apps"}
        </li>
        <li>
          <Link
            href="https://ui.watermelon.sh"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Watermelon UI
          </Link>
          {" - Modern component library with a juicy aesthetic"}
        </li>
        <li>
          <Link
            href="https://ui.unlumen.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Unlumen UI
          </Link>
          {" - Crafted UI components for modern web apps"}
        </li>
        <li>
          <Link
            href="https://skiper-ui.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Skiper UI
          </Link>
          {" - Sleek, copy-paste components with smooth animations"}
        </li>
        <li>
          <Link
            href="https://opensourceui.in/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Opensource UI
          </Link>
          {
            " - 207 copy-paste React/Next.js components (TypeScript + Tailwind v4). No install, no shadcn, no Radix — device mockups, widgets, forms, social cards. Agent skill: "
          }
          <Link
            href="https://github.com/bidyut10/opensourceui/tree/main/skills/opensource-ui"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            skills/opensource-ui
          </Link>
        </li>
        <li>
          <Link
            href="https://www.beautifului.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Beautiful UI
          </Link>
          {
            " - Copy-paste primitives for AI-native products — thinking traces, streaming answers, HITL approvals, tool chips, prompt bars. shadcn CLI, MIT. Built by Turbo ("
          }
          <Link
            href="https://x.com/theShaneLevine"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @theShaneLevine
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://aicss.dev"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            AICSS
          </Link>
          {
            " - Copy-paste UI blocks for AI agent interfaces: thinking states, reasoning traces, tool calls, streaming text, file diffs, inline citations, approval cards. React, Vue, and Svelte. Free tier plus paid Pro blocks. By Kevin ("
          }
          <Link
            href="https://x.com/kvnkld"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @kvnkld
          </Link>
          {")"}
        </li>
        <li>
          <Link
            href="https://ui.halaska.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            UI by Halaska
          </Link>
          {
            " - Single-file React UI kit for AI products, built on shadcn/ui. 38 UX patterns and ~100 components, react + react-dom only. Made for founders prototyping with coding agents: paste one prompt and the output looks designed"
          }
        </li>
        <li>
          <Link
            href="https://torph.lochie.me/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Torph
          </Link>
          {
            " - Text continuity for interfaces on the web. Dependency-free text morphing so labels transition instead of snapping (Processing → Complete). React, Vue, Svelte, or vanilla. By Lochie ("
          }
          <Link
            href="https://x.com/lochieaxon"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @lochieaxon
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm i torph
          </code>
          {" (demo below)"}
        </li>
        <li>
          <Link
            href="https://typehug.aliszu.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Typehug
          </Link>
          {
            " - Keep words together. Rule-based nonbreaking-space insertion for English and Polish: short words, numbers + units, initials, abbreviations, orphaned final pairs. Works on plain text, HTML, and formatted runs. TypeScript, MIT ("
          }
          <Link
            href="https://github.com/alexszczurek/typehug"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm install @typehug/en
          </code>
        </li>
        <li>
          <Link
            href="https://orbkit.zzzzshawn.cloud/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Orbkit
          </Link>
          {
            " - 33 free WebGL shader orbs for agent states (idle, thinking, speaking), each a React + TypeScript component installed via the shadcn CLI. 19 are ported from XorDev's shaders with permission, non-commercial with attribution. By "
          }
          <Link
            href="https://x.com/zzzzshawn/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @zzzzshawn
          </Link>
          {" ("}
          <Link
            href="https://github.com/zzzzshawn/orbkit"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx shadcn@latest add zzzzshawn/orbkit/shdr-01
          </code>
          {" (demo below)"}
        </li>
        <li>
          <Link
            href="https://loading.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            loading.dev
          </Link>
          {
            " - \"Loading, made beautiful.\" 27 loading indicators for React \u2014 Arc, Atom, Orbit, Ripple, Snake, Wave and the rest \u2014 as one npm package with zero runtime dependencies and 78 KB unpacked. MIT, React 19+. By "
          }
          <Link
            href="https://x.com/jakubkrehel"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @jakubkrehel
          </Link>
          {" and "}
          <Link
            href="https://x.com/paulfaivret"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @paulfaivret
          </Link>
          {". Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npm install loading-dev
          </code>
        </li>
      </ul>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/orbkit_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p className="mt-4">
        <Link
          href="https://torph.lochie.me/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Torph
        </Link>
        {" text morphing:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/torph_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p className="mt-4">
        <Link
          href="https://www.beui.dev/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          beUI
        </Link>
        {"'s theme toggle — the best one out there. A full-page clip-path reveal via the View Transition API:"}
      </p>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/beui_theme_toggle.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source src="/blog/cracked_react_dev/math_curve_thinking_indicator.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>
      <p>
        This thinking indicator is just two lines of math:{" "}
        <code className="bg-muted px-2 py-1 rounded text-sm">x = 7cos(t) - d·cos(7t)</code>,{" "}
        <code className="bg-muted px-2 py-1 rounded text-sm">y = 7sin(t) - d·sin(7t)</code>
      </p>
      <p className="mt-2">
        <a
          href="https://x.com/xin_pai88825/status/2039540901752774668"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Original post by Paidax
        </a>
        {" | "}
        <a
          href="https://paidax01.github.io/math-curve-loaders/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Math Curve Loaders Tool
        </a>
      </p>

      <h4>Shadcn UI Extension Libraries</h4>
      <p>
        If you use Shadcn UI, these libraries will{" "}
        <Highlight>supercharge</Highlight> your component toolkit:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.diceui.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Dice UI
          </Link>
          {" - Composable, accessible components built on shadcn/Radix — data tables, kanban, sortable, and more. Copy-paste, free & open source"}
        </li>
        <li>
          <Link
            href="https://kokonutui.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Kokonut UI
          </Link>
          {" - Beautiful Shadcn-compatible components"}
        </li>
        <li>
          <Link
            href="https://cult-ui.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cult UI
          </Link>
          {" - Stunning UI components for modern apps"}
        </li>
        <li>
          <Link
            href="https://smoothui.dev"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Smooth UI
          </Link>
          {" - Sleek and smooth animated components"}
        </li>
        <li>
          <Link
            href="https://motion-primitives.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Motion Primitives
          </Link>
          {" - Animation primitives for React & Tailwind"}
        </li>
        <li>
          <Link
            href="https://evilcharts.com/docs"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            EvilCharts
          </Link>
          {" - Open-source chart UI built with shadcn and Recharts. Beautifully designed and handcrafted"}
        </li>
        <li>
          <Link
            href="https://www.tripwire.sh/dither-kit"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            dither-kit
          </Link>
          {
            " - Composable dithered charts on a tiny canvas engine — no Recharts. Ordered-dither fills that hold up in light and dark, entrance animations, scrub tooltips, selection, and colour bloom. shadcn-style install (area, pie, or the full kit)"
          }
        </li>
        <li>
          <Link
            href="https://www.pdfcn.dev/docs"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            pdfcn
          </Link>
          {
            " - Copy-paste React PDF components via the shadcn CLI. Invoices, reports, tables — same API on Takumi or Forme. Own the code, no lock-in"
          }
        </li>
        <li>
          <Link
            href="https://www.mdxcn.dev"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            mdxcn
          </Link>
          {
            " - ASCII-framed React diagrams you copy in with the shadcn CLI, not an npm package. Dashed-frame graphs for refactors, incident reports, and tradeoffs — and the same diagram degrades to plain ASCII, so it survives GitHub, Linear, and READMEs. Ships /llms.txt and a skill so agents emit them too"
          }
        </li>
        <li>
          <Link
            href="https://ui.spectrumhq.in"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Spectrum UI
          </Link>
          {
            " - The component library your AI agents are missing. 250+ animated React components and blocks on shadcn/ui, Tailwind, and Framer Motion. Connect the MCP and ask Cursor or Claude for a component; it installs in one line, wired to your project. Commercial use OK, you own the code. By "
          }
          <Link
            href="https://x.com/arihantcodes"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @arihantcodes
          </Link>
          {" ("}
          <Link
            href="https://github.com/arihantcodes/spectrum-ui"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {")"}
        </li>
      </ul>

      <h4>Color & Theming</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://tweakcn.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            TweakCN
          </Link>
          {" - Shadcn color palette generator"}
        </li>
        <li>
          <Link
            href="https://colorion.co/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Colorion
          </Link>
          {" - Color palette selection tool"}
        </li>
      </ul>

      <h4>Icons</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.iconsclub.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Icons Club
          </Link>
          {
            " - The largest App Store icon library. Search real app icons by name or category — free to download"
          }
        </li>
        <li>
          <Link
            href="https://lobehub.com/icons"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Lobe Icons
          </Link>
          {
            " - 200+ AI/LLM brand logos as React components and static SVGs/PNGs. OpenAI, Claude, Gemini, DeepSeek, Meta, Mistral, and every other model/provider icon in mono, color, text, and avatar variants via @lobehub/icons"
          }
        </li>
        <li>
          <Link
            href="https://iconinspo.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Icon Inspo
          </Link>
          {" - Curated gallery of icon design inspiration from real products — browse by style and use case when you need ideas, not just assets"}
        </li>
        <li>
          <Link
            href="https://react-icons.github.io/react-icons/search/#q=ok"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            React Icons
          </Link>
          {" - Popular icon packs in a single package"}
        </li>
        <li>
          <Link
            href="https://lucide.dev/icons/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Lucide Icons
          </Link>
          {" - Beautiful & consistent icon toolkit"}
        </li>
        <li>
          <Link
            href="https://lucide-animated.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Lucide Animated
          </Link>
          {" - Beautifully crafted animated icons, open-source (MIT License)"}
        </li>
        <li>
          <Link
            href="https://www.heroicons-animated.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Heroicons Animated
          </Link>
          {" - Animated Heroicons in outline and solid styles. Install the React package or copy individual icons with the shadcn CLI"}
        </li>
        <li>
          <Link
            href="https://madeofjelly.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Jelly
          </Link>
          {" - Animated icons and interactive React components. Download the TypeScript source or export icons as SVG, HTML or Lottie"}
        </li>
        <li>
          <Link
            href="https://www.itshover.com/icons"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Its Hover
          </Link>
          {" - Motion-first animated icons that trigger on hover. Built with Motion.dev, works with shadcn via CLI"}
        </li>
        <li>
          <Link
            href="https://www.thiings.co/things"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Thiings
          </Link>
          {" - Massive collection of free design resources, icons, illustrations & more"}
        </li>
        <li>
          <Link
            href="https://quiver.ai/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Quiver
          </Link>
          {" - Custom SVG generation tool. Generate unique SVGs on demand for your designs"}
        </li>
        <li>
          <Link
            href="https://3dsvg.design/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            3dsvg
          </Link>
          {" - Drop in any SVG and turn it into a 3D extruded model. Tweak depth, lighting, and angle, then export"}
        </li>
        <li>
          <Link
            href="https://www.runeicons.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Rune Icons
          </Link>
          {
            " - 900+ icons, each in five styles: outline, duotone, fill, pixel, glass. Edit paths in the browser, copy as SVG or JSX. Apache 2.0"
          }
        </li>
      </ul>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source src="/blog/cracked_react_dev/3dsvg_design_demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p>was looking for brand icons today</p>
      <p>
        then remembered this existed{" "}
        <Link
          href="https://svgl.app/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          https://svgl.app/
        </Link>
        {", "}
        <Link
          href="https://www.brandbird.app/tools/svg-company-logos"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          brandbird.app/svg-company-logos
        </Link>
        {", and "}
        <Link
          href="https://thesvg.org/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          thesvg.org
        </Link>
        {" (free, open-source brand SVGs, no attribution required)"}
      </p>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">AI Development Tools</h3>

      <ul className="space-y-2">
        <li>
          <Link
            href="https://canivibecodeit.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Can I Vibecode It?
          </Link>
          {
            " - Directory of SaaS apps with one question each: can AI build you a replacement today, or is it still worth paying for? Verdicts (yes / kinda / not really) plus the death list ranked by \"I replaced this\" votes"
          }
        </li>
      </ul>

      <h4>Spec-Based Development with Claude Code</h4>
      <p>
        My favorite way to build large features with Claude Code is{" "}
        <Highlight>spec-based</Highlight>. Start with a minimal spec or prompt
        and ask Claude to interview you using the AskUserQuestionTool. Let it
        ask about technical implementation, UI & UX, concerns, tradeoffs—but
        make sure the questions are not obvious.
      </p>
      <p>
        Be very in-depth and continue the interview until it's complete. Then
        make a <Highlight>new session</Highlight> to execute the spec. This
        separation keeps context clean and execution focused.
      </p>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/how_to_use_claude_code_effectively.jpg"
          alt="How to use Claude Code effectively with spec-based development"
          width={800}
          height={600}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>

      <p>
        Copy this prompt to start your spec interview:
      </p>
      <CopyableText text="Interview me using the AskUserQuestionTool. Let it ask about technical implementation, UI & UX, concerns, tradeoffs—but make sure the questions are not obvious." />

      <h4>System-Wide AI Typing</h4>
      <p>
        Local AI predictions that show up in <Highlight>every Mac app</Highlight>.
        Press Tab to accept:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://cotypist.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cotypist
          </Link>
          {" - Predicts your next words in every Mac app — runs on-device, not in the cloud. Eerily good at picking up on what you're about to write. Open source — you can build your own version"}
        </li>
        <li>
          <Link
            href="https://www.cotabby.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Cotabby
          </Link>
          {" - Cotypist alternative. Free, open-source, on-device autocomplete that runs on Apple Intelligence or local GGUF models. Inline ghost text in any app, Tab to accept, your writing never leaves your Mac"}
        </li>
      </ul>

      <h4>Agent Source Access</h4>
      <p>
        Give coding agents access to any package&apos;s{" "}
        <Highlight>real source code</Highlight> — not just type signatures:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.npmjs.com/package/opensrc"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            opensrc
          </Link>
          {" - Use "}
          <code className="bg-muted px-2 py-1 rounded text-sm">opensrc path</code>
          {" inside other commands to search, read, or explore package implementations"}
        </li>
      </ul>
      <CopyableText text="npm install -g opensrc" />

      <h4>Reverse Engineering with Agents</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://github.com/morluto/rea"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            REA — Reverse Engineer Anything
          </Link>
          {
            " - Local MCP server and CLI for inspecting native binaries, JavaScript/Electron apps, .NET assemblies, and websites. Give Claude Code, Codex, or Cursor an app and a feature to investigate; it traces the implementation and returns findings with evidence. Native analysis uses Hopper, Ghidra, or IDA"
          }
        </li>
      </ul>
      <CopyableText text="npx rea-agents setup" />

      <h4>Stealth Browser for Agents</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://camoufox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Camoufox
          </Link>
          {" - "}
          <Highlight>An open source anti-detect browser built for AI agents</Highlight>
          {
            ". A patched Firefox that spoofs navigator, screen, WebGL, fonts and geolocation at the C++ level, with no JS injection for bot detectors to catch, and rotates fingerprints between sessions. Drop-in for your existing Playwright code. By "
          }
          <Link
            href="https://github.com/daijro/camoufox"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            daijro
          </Link>
        </li>
      </ul>
      <CopyableText text='pip install -U "camoufox[geoip]" && python3 -m camoufox fetch' />

      <h4>Agent Tool Catalog</h4>
      <p>
        Turn your coding agent into an SEO expert, a media buyer, an SDR. Give
        it <Highlight>one key</Highlight> to paid APIs instead of 42 subscriptions:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://treg.to/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            treg
          </Link>
          {
            " - OpenRouter for agent tools. 2,630 endpoints across 47 providers (Semrush, Moz, SerpApi, Hunter, Lusha, Postiz, Google Ads, Meta, image and video gen) behind a single trg_live key, billed per call at provider rates with 0% markup. Semrush at $139/mo becomes $0.006/call. BYOK routes through subscriptions you already pay for, unmetered. Credentials injected server-side, never on your machine. Works with Claude Code, Codex, OpenClaw, Hermes. Open source, AGPL ("
          }
          <Link
            href="https://github.com/superdesigndev/treg"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). $1 free credit to start. Give this line to your agent:"}
        </li>
      </ul>
      <CopyableText text="set up treg — https://treg.to/llms.txt" />

      <h4>My Claude Code &amp; Codex Skills</h4>
      <p>
        The full set of <Highlight>skills</Highlight> I keep installed in{" "}
        <code className="bg-muted px-2 py-1 rounded text-sm">~/.claude/skills/</code>
        :
      </p>
      <p className="mt-4 mb-1 font-semibold">Code Quality</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://github.com/cursor/plugins/blob/main/cursor-team-kit/skills/thermo-nuclear-code-quality-review/SKILL.md"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            thermo-nuclear-code-quality-review
          </Link>
          {" - Brutally strict maintainability review. Blocks files past 1,000 lines, rejects ad-hoc spaghetti conditionals, kills thin abstractions and magical behavior, and enforces architectural boundaries. From Cursor's team kit — this is "}
          <Highlight>not</Highlight>
          {" a polite reviewer"}
        </li>
      </ul>
      <p className="mt-4 mb-1 font-semibold">
        Agent Orchestration &amp; Usage (
        <Link
          href="https://github.com/BuilderIO/skills"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          BuilderIO/skills
        </Link>
        )
      </p>
      <ul className="space-y-2">
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">efficient-fable</code>
          {" - Claude Fable orchestrates while cheaper subagents grind through token-heavy work"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">efficient-frontier</code>
          {" - Same pattern for any high-cost frontier model"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">stay-within-limits</code>
          {" - Pauses near your 5-hour/weekly usage cap, resumes when clear"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">quick-recap</code>
          {" - Red/yellow/green status block convention for responses"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">visual-plan</code>
          {" - Text plans → interactive visual plans (diagrams, file maps, annotated code)"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">visual-recap</code>
          {" - PR/branch/commit/diff → interactive visual recap"}
        </li>
      </ul>
      <p className="mt-4 mb-1 font-semibold">Frontend &amp; Design</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.skills.sh/emilkowalski/skills/emil-design-eng"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            <code className="bg-muted px-2 py-1 rounded text-sm">emil-design-eng</code>
          </Link>
          {" - Emil Kowalski's design engineering philosophy as a skill: when to animate and when not to, easing and duration values, the invisible details that make software feel right. \"Taste is trained, not innate.\" 270K+ installs. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add https://github.com/emilkowalski/skills --skill emil-design-eng
          </code>
        </li>
        <li>
          <Link
            href="https://www.skills.sh/jakubkrehel/skills/better-ui"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            <code className="bg-muted px-2 py-1 rounded text-sm">better-ui</code>
          </Link>
          {" - UI polish reference with exact values, not vibes: concentric border radius (outer = inner + padding), optical over geometric alignment, surface depth, contextual icons, hit areas, specific duration/curve/scale/blur numbers. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add https://github.com/jakubkrehel/skills --skill better-ui
          </code>
        </li>
        <li>
          <Link
            href="https://kosta.fyi/skills/tactile-design"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            <code className="bg-muted px-2 py-1 rounded text-sm">tactile-design</code>
          </Link>
          {
            " - Kills the flat default-agent UI. Three rules: tactile (\"controls look like objects\": a fine ring, a crisp drop shadow, a slight shrink on press), layered (\"every surface knows what it sits on, in light and in dark\"), and quiet (\"one type weight, a neutral palette, thin lines and very little colour\"). Covers tokens, buttons, inputs, dropdowns, drawers, tables, charts, layout, motion and mobile touch targets, for any typeface and colours, and the site shows every example built once by an agent alone and once with the skill. MIT, by Kosta, lead designer at steel.dev ("
          }
          <Link
            href="https://github.com/kosta4a/tactile-design"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add kosta4a/tactile-design
          </code>
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">frontend-design</code>
          {" - Production-grade frontend interfaces that dodge generic AI aesthetics"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">ui-skills</code>
          {" - Opinionated React/TS/Tailwind constraints and composition patterns"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">web-design-guidelines</code>
          {" - Audits UI code against Web Interface Guidelines (a11y, UX)"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">vercel-react-best-practices</code>
          {" - React/Next.js performance guidelines from Vercel Engineering"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">remotion-best-practices</code>
          {" - Best practices for Remotion (video creation in React)"}
        </li>
        <li>
          <Link
            href="https://benji.org/stageshow"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            <code className="bg-muted px-2 py-1 rounded text-sm">stageshow</code>
          </Link>
          {
            " - Faux product UI that reads like the real product: stills, feature cards, cursor demos, and bento grids in React and plain CSS. Ships composition and motion rules, a copyable kit, gold examples plus real-product studies (Linear, Figma, Gmail, iMessage, Finder), and a filming script so the agent records its own demo and checks every frame before handing it over. By "
          }
          <Link
            href="https://x.com/benjitaylor/status/2116593247854453244"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @benjitaylor
          </Link>
          {" ("}
          <Link
            href="https://github.com/benjitaylor/skills"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add benjitaylor/skills --skill stageshow
          </code>
        </li>
      </ul>
      <p className="mt-4 mb-1 font-semibold">Video &amp; Media</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://github.com/kajisho5/ffmpeg-skill"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            <code className="bg-muted px-2 py-1 rounded text-sm">ffmpeg-skill</code>
          </Link>
          {
            " - Gives your coding agent a video editor. 42 tools on local FFmpeg: cut, join, silence removal, reframe 16:9 → 9:16, animated and karaoke captions, overlays, LUTs and HDR → SDR, loudness to -14 LUFS, multicam sync, and one-command exports for TikTok, Reels, Shorts, YouTube, X, and LinkedIn. The agent probes, edits, then checks its own output with a contact sheet. Also an MCP server. No cloud, no API keys, Python stdlib only, MIT. Install: "
          }
          <code className="bg-muted px-2 py-1 rounded text-sm">
            npx skills add kajisho5/ffmpeg-skill
          </code>
        </li>
      </ul>
      <p className="mt-4 mb-1 font-semibold">Writing &amp; Content</p>
      <ul className="space-y-2">
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">humanizer</code>
          {" - Strips AI-writing tells, based on Wikipedia's \"Signs of AI writing\" guide"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">graphify</code>
          {" - Any input → clustered knowledge graph (HTML + JSON + audit report)"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">tiktok-hooks</code>
          {" - Gen-Z / college-apps TikTok hooks for the first 1-3 seconds of a video"}
        </li>
        <li>
          <code className="bg-muted px-2 py-1 rounded text-sm">archive-conversation</code>
          {" - Saves a chat as a clean, Obsidian-compatible note"}
        </li>
      </ul>

      <h4>Kill AI Slop in Your Writing</h4>
      <p>
        <Link
          href="https://github.com/hardikpandya/stop-slop"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Stop Slop
        </Link>
        {" - A Claude skill that teaches the model to spot and strip "}
        <Highlight>AI-tell writing patterns</Highlight>
        {" — throat-clearing openers, em-dash overuse, the rule of three, binary contrasts, hollow meta-commentary. Add it as a Claude Code skill, drop it into a Project, or paste it into a system prompt to make output sound human instead of robotic."}
      </p>

      <h4>Track Your AI Usage Limits</h4>
      <p>
        Keep every AI coding <Highlight>usage window</Highlight> in your menu
        bar — never get blindsided by a rate limit mid-session:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://codexbar.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            CodexBar
          </Link>
          {" - Tiny menu bar app that tracks usage windows, credits, costs, and resets across 40+ providers (Codex, Claude Code, Cursor, Gemini, Copilot, and more). Free, open-source, no login required. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            brew install --cask steipete/tap/codexbar
          </code>
        </li>
      </ul>

      <h4>AI Image Generation</h4>
      <p>
        Generate stunning visuals with <Highlight>AI-powered</Highlight> image
        generation tools:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.comfy.org/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ComfyUI
          </Link>
          {" - Powerful and modular Stable Diffusion GUI and backend"}
        </li>
        <li>
          <Link
            href="https://www.youtube.com/watch?v=g74Cq9Ip2ik"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ComfyUI Tutorial
          </Link>
          {" - Learn how to use ComfyUI effectively"}
        </li>
        <li>
          <Link
            href="https://diffusion.studio/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Diffusion Studio
          </Link>
          {" - Browser-based AI video editor"}
        </li>
      </ul>

      <h4>AI Inference Benchmarks</h4>
      <p>
        Know what you&apos;re actually paying for in{" "}
        <Highlight>tokens, cost, and watts</Highlight>:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://inferencex.semianalysis.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            InferenceX
          </Link>
          {" - Open-source benchmarking platform from SemiAnalysis that continuously measures AI inference across GPUs (NVIDIA, AMD), models (DeepSeek, Llama, Qwen), and frameworks — transparent, reproducible numbers on throughput, cost efficiency, and tokens per watt"}
        </li>
      </ul>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">Knowledge Management</h3>

      <h4>Obsidian - Your Second Brain</h4>
      <p>
        Every cracked dev needs a <Highlight>second brain</Highlight> to store
        knowledge:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.youtube.com/watch?v=dfbT9_kww4U"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Building the Second Brain
          </Link>
          {" - Complete guide"}
        </li>
        <li>
          <Link
            href="https://www.youtube.com/watch?v=QgbLb6QCK88&list=PL3NaIVgSlAVLHty1-NuvPa9V0b0UwbzBd&index=1"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Obsidian Basics
          </Link>
          {" - Get started"}
        </li>
      </ul>

      <h4>Learning Resources</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://brrrviz.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            BrrrViz
          </Link>
          {" - Interactive visualizations for learning GPU programming"}
        </li>
        <li>
          <Link
            href="https://fragcoord.xyz/explore"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fragcoord
          </Link>
          {" - Browse and copy shader code snippets — a fragment shader gallery"}
        </li>
        <li>
          <Link
            href="https://hackertube.org/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            HackerTube
          </Link>
          {" - "}
          <Highlight>The YouTube videos Hacker News keeps telling each other to watch</Highlight>
          {
            ". Every HN comment was scanned for YouTube links, and a video only makes the cut if at least three people recommended it in at least three different months. That leaves roughly 7,000 conference talks, lectures and documentaries, ranked by staying power instead of watch time. Every video page shows what HN actually said about it, search works by topic, and the whole dataset is downloadable under ODC-By. Built by Claude Opus in Claude Code, prompted into existence by "
          }
          <Link
            href="https://x.com/karpathy"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @karpathy
          </Link>
          {"."}
        </li>
      </ul>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">Dev Workflow Optimization</h3>

      <h4>Developer Utilities</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://github.com/productdevbook/port-killer"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Port Killer
          </Link>
          {" - Native macOS app for finding and killing processes on open ports. Perfect for developers"}
        </li>
        <li>
          <Link
            href="https://github.com/tw93/Mole"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Mole
          </Link>
          {" - Deep clean and optimize your Mac. Install via: brew install tw93/tap/mole"}
        </li>
        <li>
          <Link
            href="https://flairy-app.framer.website/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Flairy
          </Link>
          {
            " - Custom folder icons for Mac. 50+ thoughtfully crafted icons for design, video, AI, finance, and more — native feel for macOS Tahoe"
          }
        </li>
        <li>
          <Link
            href="https://tinyhand.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            TinyHand
          </Link>
          {
            " - A toy hand on a stick that follows your cursor on screen. Clicks make a soft tap, drag to draw lines that fade after 3 seconds. ⌃⌥H toggles it, ⌃⌥X clears the drawing. 37 pointers, made for screen recordings, demos, and calls. Free, MIT, macOS 13+. By "
          }
          <Link
            href="https://x.com/nilbuild"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            @nilbuild
          </Link>
          {" ("}
          <Link
            href="https://github.com/nilbuild/tinyhand"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {", "}
          <Link
            href="https://x.com/i/status/2116514705254531072"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Tweet
          </Link>
          {") (demo below)"}
        </li>
      </ul>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/tinyhand_demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>
      <div className="my-6">
        <GalleryImage
          src="/blog/cracked_react_dev/flairy_folder_icons.webp"
          alt="Flairy custom macOS folder icons grid"
          width={1200}
          height={800}
          className="w-full max-w-2xl rounded-lg mx-auto"
        />
      </div>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://mesurer.ibelick.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Mesurer
          </Link>
          {" - Measure and align everything on localhost. Pixel-perfect overlay tool for your browser"}
        </li>
        <li>
          <Link
            href="https://www.mail-tester.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Mail Tester
          </Link>
          {" - Test the health of an email and get a spam score. Send your email to their address and get a full deliverability report"}
        </li>
        <li>
          <Link
            href="https://123apps.com/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            123apps
          </Link>
          {" - Free online suite of audio, video, and PDF tools. Convert, edit, trim, merge, and compress files right in the browser - no installs, no signups"}
        </li>
        <li>
          <Link
            href="https://sci-bot.ru/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Sci-Bot
          </Link>
          {" - Find and download research papers by DOI, title, or URL. The tool you wish your university had"}
        </li>
        <li>
          <Link
            href="https://amverge.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            AMVerge
          </Link>
          {" - All-in-one scene selection tool. Auto-segments any video into scenes via I-frame detection, hover-preview clips, merge into montages, MP4 export"}
        </li>
        <li>
          <Link
            href="https://github.com/ronitsingh10/FineTune"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            FineTune
          </Link>
          {" - Free, open-source SoundSource alternative for Mac. Per-app volume control and audio routing in the menu bar"}
        </li>
        <li>
          <Link
            href="https://trimmy.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Trimmy
          </Link>
          {" - Watches your clipboard and folds multi-line shell snippets (pipes, redirects, line continuations) into a single pasteable line. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            brew install --cask steipete/tap/trimmy
          </code>
        </li>
        <li>
          <Link
            href="https://github.com/aurorascharff/ClickLight"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ClickLight
          </Link>
          {" - Tiny menu bar app that highlights your clicks for live demos and screen shares — for the live moment, before there's a recording to polish. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            brew install --cask aurorascharff/clicklight/clicklight
          </code>
        </li>
        <li>
          <Link
            href="https://abue-ammar.github.io/tinycast/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Tinycast
          </Link>
          {" - Fully native, open-source Raycast alternative for Mac. App launcher, clipboard history, inline calculator (units, currency, time zones), window management, snippets, and BYO-key AI chat. Runs Raycast extensions in JavaScriptCore. Swift 6, zero dependencies, no Electron, under 100 MB, nothing leaves your Mac. AGPL-3.0 ("}
          <Link
            href="https://github.com/abue-ammar/tinycast"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            GitHub
          </Link>
          {"). Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            brew tap abue-ammar/tinycast && brew install --cask tinycast
          </code>
        </li>
        <li>
          <Link
            href="https://exiftool.org/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            ExifTool
          </Link>
          {" - Phil Harvey's open-source metadata Swiss-army knife. A Perl library + CLI that reads, writes, and edits metadata in basically every media file format that exists. Install: "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            brew install exiftool
          </code>
        </li>
        <li>
          <Link
            href="https://portless.sh/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Portless
          </Link>
          {" - Replaces port numbers with stable, named .localhost URLs for local development. For humans and agents"}
        </li>
        <li>
          <Link
            href="https://agent-browser.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Agent Browser
          </Link>
          {" - Browser automation CLI designed for AI agents. Compact text output minimizes context usage. 100% native Rust"}
        </li>
      </ul>

      <h4>yt-dlp Commands</h4>
      <p>
        <Link
          href="https://github.com/yt-dlp/yt-dlp"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          yt-dlp
        </Link>
        {" is essential for downloading videos and audio from YouTube and 1000+ other sites. Here are the two commands you'll use most:"}
      </p>
      <p className="mt-4 mb-2 font-semibold">Download as MP4 (best quality video):</p>
      <pre className="bg-muted/50 border border-border rounded-lg p-4 my-2 overflow-x-auto">
        <code className="text-sm">
          {`yt-dlp -f "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" <URL>`}
        </code>
      </pre>
      <p className="mt-4 mb-2 font-semibold">Download as MP3 (audio only):</p>
      <pre className="bg-muted/50 border border-border rounded-lg p-4 my-2 overflow-x-auto">
        <code className="text-sm">
          {`yt-dlp -x --audio-format mp3 <URL>`}
        </code>
      </pre>

      <h4>Terminal Music Player</h4>
      <p>
        <Link
          href="https://github.com/bjarneo/cliamp"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          cliamp
        </Link>
        {" - Winamp-inspired terminal music player with spectrum visualizer, 10-band EQ, and support for MP3/FLAC/WAV/OGG/AAC. Streams YouTube and SoundCloud via yt-dlp, plays internet radio, and has 17 built-in themes."}
      </p>
      <CopyableText text="curl -fsSL https://raw.githubusercontent.com/bjarneo/cliamp/HEAD/install.sh | sh" />

      <h4>The Primeagen Way</h4>
      <p>
        Learn from one of the most <Highlight>efficient</Highlight> developers
        in the game:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://youtu.be/bdumjiHabhQ"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Primeagen Dev Workflow
          </Link>
          {" - Speed is everything"}
        </li>
        <li>
          <Link
            href="https://www.youtube.com/watch?v=CbQGeaa8XrQ"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            NVIM Guide
          </Link>
          {" - Master the editor"}
        </li>
      </ul>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">Startup Quick Setup</h3>
      <p>
        Need to ship <Highlight>FAST</Highlight>? These are premium resources:
      </p>

      <ul className="space-y-2 mb-6">
        <li>
          <Link
            href="https://www.aura.build/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Aura
          </Link>
          {" - Like Replit or Lovable, but specifically for beautiful landing pages. Ship stunning pages fast."}
        </li>
        <li>
          <Link
            href="https://visitors.now/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Visitors.now
          </Link>
          {" - Beautiful landing page inspiration"}
        </li>
        <li>
          <Link
            href="https://www.styleui.dev/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            StyleUI
          </Link>
          {" - Curated landing page design inspiration"}
        </li>
        <li>
          <Link
            href="https://landscapes.directory/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Landscapes Directory
          </Link>
          {" - Curated directory of landing pages and website inspiration"}
        </li>
        <li>
          <Link
            href="https://www.startupperks.xyz/perks"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Startup Perks
          </Link>
          {" - Free perks and discounts for startups on tools, services, and credits"}
        </li>
      </ul>

      <h4>Cold Emails That Get Replies</h4>
      <p>
        <Link
          href="https://www.lavender.ai/"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          Lavender
        </Link>
        {"'s best advice for writing cold emails. The whole game is "}
        <Highlight>getting a reply</Highlight>
        {", not booking the meeting:"}
      </p>
      <ol className="space-y-1">
        {coldEmailTips.map((tip) => (
          <li key={tip.rule}>
            <strong>{tip.rule}</strong>
            {` - ${tip.reason}`}
          </li>
        ))}
      </ol>

      <div className="my-8 border-b border-border" />

      <h3 className="text-primary">Tips & Tricks</h3>

      <h4>Ghostty Liquid Glass</h4>
      <p>
        Make Ghostty a floating <Highlight>Liquid Glass</Highlight> panel over
        whatever&apos;s behind it. Drop this in your config:
      </p>
      <pre className="bg-muted/50 border border-border rounded-lg p-4 my-4 overflow-x-auto">
        <code className="text-sm">
          {`background-opacity = 0.0
background-blur = macos-glass-clear
macos-titlebar-style = transparent`}
        </code>
      </pre>
      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/ghostty_liquid_glass.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <h4>DevTools: Inspect Disappearing Elements</h4>
      <p>
        Ever struggled to inspect tooltips or dropdowns that disappear when you
        move your mouse? Here's a <Highlight>pro tip</Highlight> from{" "}
        <Link
          href="https://x.com/kamrify/status/1951884835951202500"
          target="_blank"
          className="text-primary hover:text-primary/80 underline underline-offset-2"
        >
          @kamrify
        </Link>
        :
      </p>

      <div className="my-6">
        <GalleryVideo className="w-full max-w-2xl rounded-lg mx-auto">
          <source
            src="/blog/cracked_react_dev/devtools-inspect-disappearing-elements.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </GalleryVideo>
      </div>

      <p>
        Use the <Highlight>DevTools debugger</Highlight> to freeze the page:
      </p>
      <ul className="space-y-2">
        <li>Open DevTools Console</li>
        <li>Trigger the element you want to inspect</li>
        <li>
          While it's visible, run:{" "}
          <code className="bg-muted px-2 py-1 rounded text-sm">
            {`setTimeout(() => {debugger}, 3000)`}
          </code>
        </li>
        <li>
          You now have 3 seconds to position your cursor before the page freezes
        </li>
        <li>Inspect the element at your leisure!</li>
      </ul>

      <div className="my-8 border-b border-border" />

      <h4>Design System Prompt</h4>
      <p>Use this prompt to extract design systems from any website:</p>

      <pre className="bg-muted/50 border border-border rounded-lg p-4 my-6 overflow-x-auto">
        <code className="text-sm">
          {`Create a JSON profile design system that extracts visual data from
these screenshots so that I can use the JSON output in Cursor to
give it context on how to replicate such design systems in a
consistent style. Avoid including the contents of the specific
images. The output should include the design style, the structure
and anything that'll help an AI replicate such designs.`}
        </code>
      </pre>

      <h4>Meta Tags & SEO</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://metatags.io/?url=https://kshitijdhyani.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Meta Tags Generator
          </Link>
          {" - Preview and optimize your meta tags"}
        </li>
        <li>
          <Link
            href="https://seotest.me/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            SEO Test
          </Link>
          {" - Comprehensive SEO analysis tool"}
        </li>
        <li>
          <Link
            href="https://favicon.io/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Favicon.io
          </Link>
          {" - Quick and easy favicon generator for your website"}
        </li>
      </ul>

      <h4>Verification & Testing Tools</h4>
      <p>
        After deploying, test your metadata with these tools:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://www.opengraph.xyz/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Open Graph Debugger
          </Link>
          {" - Preview how links appear on social media"}
        </li>
        <li>
          <Link
            href="https://developers.facebook.com/tools/debug/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Facebook Sharing Debugger
          </Link>
          {" - Test Facebook/Meta preview"}
        </li>
        <li>
          <Link
            href="https://www.linkedin.com/post-inspector/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            LinkedIn Post Inspector
          </Link>
          {" - Test LinkedIn preview"}
        </li>
        <li>
          <Link
            href="https://search.google.com/test/rich-results"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Google Rich Results Test
          </Link>
          {" - Validate structured data (JSON-LD)"}
        </li>
        <li>
          <Link
            href="https://validator.schema.org/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Schema.org Validator
          </Link>
          {" - Detailed schema validation"}
        </li>
      </ul>

      <h4>Performance Optimization</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://x.com/brenolasserre/status/1956290374881693745?s=46"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Reducing Image Load Size
          </Link>
          {" - Crucial for performance"}
        </li>
        <li>
          <Link
            href="https://squoosh.app/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Squoosh
          </Link>
          {" - Google's powerful image compression tool with various codecs"}
        </li>
        <li>
          <Link
            href="https://clarityai.co/"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Clarity AI
          </Link>
          {" - Upscale and enhance your images with AI Magic"}
        </li>
      </ul>

      <h4>Fonts That Hit Different</h4>
      <p>
        If you want to take your website typography to the next level, check out
        these 2 websites for fonts:
      </p>
      <ul className="space-y-2">
        <li>
          <Link
            href="https://fontshare.com"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Fontshare
          </Link>
          {" - Free, high-quality fonts by Indian Type Foundry"}
        </li>
        <li>
          <Link
            href="https://uncut.wtf"
            target="_blank"
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            Uncut
          </Link>
          {" - Free typefaces for the contemporary designer"}
        </li>
      </ul>

    </div>
  );
}
