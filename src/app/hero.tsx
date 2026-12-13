
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonClassName, Typography } from "@/components/ui";
import { SITE, asset } from "@/lib/site";

function Monogram() {
  return (
    <div className="grid h-full place-items-center bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="text-center">
        <span
          aria-hidden="true"
          className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-white text-4xl font-medium text-black shadow-sm"
        >
          AK
        </span>
        <Typography className="mt-4 font-normal !text-black">
          Portrait to be added
        </Typography>
      </div>
    </div>
  );
}

function Hero({ hasPhoto }: { hasPhoto: boolean }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = hasPhoto && !failed;

  return (
    <header id="home" className="scroll-mt-24 bg-white p-8">
      <div className="container mx-auto grid h-full min-h-[60vh] w-full grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div className="row-start-2 lg:row-auto">
          <Typography
            variant="h1"
            color="blue-gray"
            className="hero-title mb-2 text-3xl !leading-tight !text-black lg:text-5xl"
          >
            {SITE.name}
          </Typography>

          <Typography
            variant="h2"
            color="blue-gray"
            className="mb-4 text-2xl !leading-tight !text-black lg:text-4xl"
          >
            {SITE.role}
            <span className="mt-2 block text-xl font-normal !leading-snug text-gray-700 lg:text-2xl">
              {SITE.specialty}
            </span>
          </Typography>

          <Typography
            variant="lead"
            className="hero-lead mb-4 !text-black md:pr-16 xl:pr-28"
          >
            I&apos;m a {SITE.role} and Co-Founder at {SITE.company}. My work spans
            web development, AI automation, and Google Ads, where I combine
            software development and digital technologies to solve real business
            challenges.
          </Typography>

          <div className="hero-actions mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className={buttonClassName()}>
              View my work
            </a>
            <a
              href="#contact"
              className={buttonClassName({
                variant: "outlined",
                color: "gray",
              })}
            >
              Get in touch
            </a>
          </div>
          <Link
            href="/services/whatsapp-chatbot#demo"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2 text-sm font-medium text-[#0b6b45] transition-colors hover:bg-[#25D366]/20"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
            </span>
            Try the live chatbot demo
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="hero-portrait relative h-[28rem] w-full overflow-hidden rounded-xl bg-gray-100 sm:h-[36rem]">
          {showPhoto ? (
            <Image
              src={asset(SITE.photo)}
              alt={`Portrait of ${SITE.name}`}
              fill
              priority
              sizes="(min-width: 960px) 50vw, 85vw"
              className="object-cover object-top"
              onError={() => setFailed(true)}
            />
          ) : (
            <Monogram />
          )}
        </div>
      </div>
    </header>
  );
}

export default Hero;
