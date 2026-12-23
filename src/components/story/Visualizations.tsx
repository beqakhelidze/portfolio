"use client";

import { useState } from "react";
import type { Achievement } from "@/data/portfolio";
import { cardClass, chipClass, tabButtonClass } from "@/components/ui/styles";

function FlowRow({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {nodes.map((node, index) => (
        <div key={node} className="flex items-center gap-2">
          <div className={chipClass}>{node}</div>
          {index < nodes.length - 1 && (
            <div className="h-px w-4 rounded-full bg-[#d7c4a3]" aria-hidden />
          )}
        </div>
      ))}
    </div>
  );
}

function EcommerceFlow() {
  return (
    <div className="mt-3 grid gap-3">
      <FlowRow nodes={["Browser", "Storefront UI", "PHP application", "Rendered page"]} />
      <p className="m-0 leading-6 text-[#c9c2b6]">
        A shopper action moved through the interface and PHP application logic, then returned as a working page.
      </p>
    </div>
  );
}

function VrexRealtime() {
  return (
    <div className="mt-3 grid gap-3">
      <div className="grid gap-2 sm:grid-cols-2">
        {[
          ["React interface", "Configure experiences and device content"],
          ["NestJS / Node.js APIs", "Manage VR experiences and content updates"],
          ["VR devices", "Receive videos, images, and text"],
          ["WebRTC", "Peer-to-peer setup and signaling"],
        ].map(([title, detail]) => (
          <div key={title} className={cardClass}>
            <strong className="block">{title}</strong>
            <span className="text-sm text-[#c9c2b6]">{detail}</span>
          </div>
        ))}
      </div>
      <FlowRow nodes={["Operator UI", "Backend API", "Connected device"]} />
      <p className="m-0 leading-6 text-[#c9c2b6]">
        Real-time work sat beside the content APIs: devices needed connection setup and signaling before they could communicate.
      </p>
    </div>
  );
}

function AdRequest() {
  return (
    <div className="mt-3 grid gap-3">
      <FlowRow
        nodes={["Unity Game SDK", "API Gateway", "Lambda", "DSP integrations", "Ad response"]}
      />
      <div className="relative h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
        <span className="animate-travel absolute top-0.5 h-1 w-4 rounded-full bg-[#e8d5a3]" />
      </div>
      <p className="m-0 leading-6 text-[#c9c2b6]">
        A Unity SDK request entered through API Gateway, ran in Lambda, and was orchestrated across DSP connections before the ad response returned.
      </p>
    </div>
  );
}

function DspModes() {
  const [mode, setMode] = useState<"waterfall" | "parallel">("waterfall");

  return (
    <div className="mt-3 grid gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          className={tabButtonClass(mode === "waterfall")}
          onClick={() => setMode("waterfall")}
        >
          Waterfall
        </button>
        <button
          type="button"
          className={tabButtonClass(mode === "parallel")}
          onClick={() => setMode("parallel")}
        >
          Parallel
        </button>
      </div>
      {mode === "waterfall" ? (
        <div className="grid gap-2">
          <div className={chipClass}>Lambda</div>
          <div className={`${chipClass} animate-pulse`}>DSP A</div>
          <div className={`${chipClass} animate-pulse [animation-delay:350ms]`}>DSP B</div>
          <div className={`${chipClass} animate-pulse [animation-delay:700ms]`}>DSP C</div>
          <p className="m-0 leading-6 text-[#c9c2b6]">
            Requests happen sequentially. The next DSP is queried according to the waterfall logic.
          </p>
        </div>
      ) : (
        <div className="grid gap-2">
          <div className={chipClass}>Lambda</div>
          <div className="flex flex-wrap gap-2">
            <span className={`${chipClass} animate-pulse`}>DSP A</span>
            <span className={`${chipClass} animate-pulse`}>DSP B</span>
            <span className={`${chipClass} animate-pulse`}>DSP C</span>
          </div>
          <div className={chipClass}>Collect and evaluate responses</div>
          <p className="m-0 leading-6 text-[#c9c2b6]">
            Multiple DSPs are queried concurrently, then responses are collected and evaluated.
          </p>
        </div>
      )}
      <p className="m-0 leading-6 text-[#c9c2b6]">
        The switch let the business choose how demand was requested, which mattered for fill opportunities.
      </p>
    </div>
  );
}

function HotPath() {
  const [view, setView] = useState<"before" | "after">("before");

  return (
    <div className="mt-3 grid gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          className={tabButtonClass(view === "before")}
          onClick={() => setView("before")}
        >
          Before
        </button>
        <button
          type="button"
          className={tabButtonClass(view === "after")}
          onClick={() => setView("after")}
        >
          After
        </button>
      </div>
      {view === "before" ? (
        <FlowRow nodes={["Request", "Lambda + TypeORM + HTTP deps", "PostgreSQL"]} />
      ) : (
        <div className="grid gap-3">
          <FlowRow nodes={["Request", "Lean hot-path Lambda", "Redis cache"]} />
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={cardClass}>
              <strong className="block">Cache hit</strong>
              <span className="text-sm text-[#c9c2b6]">
                Return the cached result and skip extra backend work.
              </span>
            </div>
            <div className={cardClass}>
              <strong className="block">Cache miss</strong>
              <span className="text-sm text-[#c9c2b6]">
                Continue to PostgreSQL, then store the result in Redis.
              </span>
            </div>
          </div>
        </div>
      )}
      <p className="m-0 leading-6 text-[#c9c2b6]">
        Hot-path Lambda functionality was separated, unnecessary TypeORM and HTTP dependencies were removed from that path, and Redis caching reduced repeated processing.
      </p>
    </div>
  );
}

function K6Load() {
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      <div className={cardClass}>
        <strong className="block font-serif text-3xl">213,924</strong>
        <span className="text-sm text-[#c9c2b6]">requests</span>
      </div>
      <div className={cardClass}>
        <strong className="block font-serif text-3xl">1h 10m</strong>
        <span className="text-sm text-[#c9c2b6]">approximate duration</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10 sm:col-span-2" aria-hidden>
        <span className="animate-fill block h-full rounded-full bg-gradient-to-r from-[#7ec8c3] to-[#e8d5a3]" />
      </div>
      <p className="m-0 leading-6 text-[#c9c2b6] sm:col-span-2">
        This is a recorded k6 milestone used to validate backend performance. It is shown as measured, without converting it into invented throughput or latency claims.
      </p>
    </div>
  );
}

function AwsInfra() {
  const services = [
    "Lambda",
    "API Gateway",
    "RDS PostgreSQL",
    "ElastiCache",
    "OpenSearch",
    "SES",
    "Provisioned concurrency",
    "AWS CDK",
  ];
  return (
    <div className="mt-3 grid gap-3">
      <div className="flex flex-wrap gap-2">
        {services.map((service) => (
          <span key={service} className={chipClass}>
            {service}
          </span>
        ))}
      </div>
      <p className="m-0 leading-6 text-[#c9c2b6]">
        This stage moved the work from application code toward cloud infrastructure and system architecture.
      </p>
    </div>
  );
}

function LeadershipViz() {
  return (
    <div className="mt-3 grid gap-3">
      <FlowRow nodes={["Requirements", "Architecture", "Team delivery", "Release"]} />
      <p className="m-0 leading-6 text-[#c9c2b6]">
        Leadership combined engineering execution, technical decisions, and communication with stakeholders.
      </p>
    </div>
  );
}

export function AchievementViz({ achievement }: { achievement: Achievement }) {
  switch (achievement.visualization) {
    case "ecommerce-flow":
      return <EcommerceFlow />;
    case "vrex-realtime":
      return <VrexRealtime />;
    case "ad-request":
      return <AdRequest />;
    case "dsp-modes":
      return <DspModes />;
    case "hot-path":
      return <HotPath />;
    case "k6-load":
      return <K6Load />;
    case "aws-infra":
      return <AwsInfra />;
    case "leadership":
      return <LeadershipViz />;
    default:
      return null;
  }
}
