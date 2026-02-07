"use client";

import { MapPin, Coins, Clock, Flame, AlertTriangle } from "lucide-react";

export interface JobListing {
  title: string;
  guild: string;
  location: string;
  salary: string;
  posted: string;
  applicants: string;
  requirements: string[];
  redFlag?: string;
  hot?: boolean;
}

const JOBS: JobListing[] = [
  {
    title: "10x Engineer (Mythical Creature)",
    guild: "Every Startup Ever Guild",
    location: "Remote (Barrens-friendly)",
    salary: "Competitive (we won't tell you)",
    posted: "3 moons ago",
    applicants: "4,721 adventurers",
    requirements: [
      "15+ years of React (invented 11 years ago)",
      "Must be a self-starter, finisher, and middle-r",
      "Comfortable wearing many hats (Polymorph (Self) required)",
      "\"Rockstar\" who also does support tickets",
    ],
    redFlag: "\"We're like a family here\" (translation: no overtime pay)",
    hot: true,
  },
  {
    title: "Junior Necromancer (Entry Level)",
    guild: "The Shadow Consultancy",
    location: "Undercity (hybrid - 3 days in crypt)",
    salary: "2-5 Gold/hour + exposure",
    posted: "1 moon ago",
    applicants: "12,847 desperate souls",
    requirements: [
      "PhD in Dark Arts",
      "10 years raising the dead",
      "Must accept 'junior' title despite requirements",
      "Passion for reanimation (this means free overtime)",
    ],
    redFlag: "Entry level position requiring a decade of experience. Classic.",
  },
  {
    title: "Thought Leadership Paladin",
    guild: "The LinkedIn Realm (yes, really)",
    location: "Anywhere with WiFi crystal access",
    salary: "Exposure Bucks + Stock Illusions",
    posted: "Just now",
    applicants: "0 (everyone is confused by this title)",
    requirements: [
      "Must post 'Agree?' after every statement",
      "5+ years of humblebragging experience",
      "Ability to turn any life event into a leadership lesson",
      "Must reference 'the grind' at least 3x per post",
    ],
  },
  {
    title: "Senior Synergy Optimizer",
    guild: "Deloitte War Clan",
    location: "Client site (wherever they send you)",
    salary: "150-300 Gold/day (minus guild cut of 80%)",
    posted: "Eternal (always hiring)",
    applicants: "Consultants regenerate infinitely",
    requirements: [
      "MBA from Dalaran Academy or equivalent",
      "Expert-level PowerPoint (Scroll of Presentation Rank 5)",
      "Can say 'circle back' without laughing",
      "Owns at least 3 identical blue robes",
    ],
    redFlag: "You will be on a plane every Monday. Your home becomes theoretical.",
  },
  {
    title: "Full-Stack Siege Engineer (URGENT)",
    guild: "Series A Startup (Name TBD)",
    location: "A garage in Stormwind",
    salary: "0.3% equity + ramen budget",
    posted: "Posted while founders argue about the company name",
    applicants: "3 (all are the founder's friends)",
    requirements: [
      "Build our entire product in 2 weeks",
      "Frontend, backend, mobile, DevOps, design, and marketing",
      "Must be passionate (code word for 'accept below-market pay')",
      "\"Ownership mentality\" (you own the work, they own the company)",
    ],
    redFlag: "\"Fast-paced environment\" = we have no idea what we're doing",
    hot: true,
  },
];

export default function JobListings({ jobs: jobsProp }: { jobs?: JobListing[] } = {}) {
  const items = jobsProp ?? JOBS;
  return (
    <div className="wc-frame wc-parchment rounded-sm p-4">
      <div className="relative z-10">
        <h3 className="mb-3 font-[family-name:var(--font-cinzel)] text-sm font-semibold text-gold-300">
          Quest Board (Jobs)
        </h3>
        <div className="space-y-3">
          {items.slice(0, 3).map((job, i) => (
            <div key={i} className="rounded-sm border border-gold-700/15 bg-wc-card/20 p-2.5">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-xs font-semibold text-gold-200">{job.title}</h4>
                {job.hot && <Flame className="h-3.5 w-3.5 shrink-0 text-health" />}
              </div>
              <p className="text-[10px] text-wc-text-dim">{job.guild}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[9px] text-wc-text-dim/60">
                <span className="flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" />{job.location}</span>
                <span className="flex items-center gap-0.5"><Coins className="h-2.5 w-2.5" />{job.salary}</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[9px] text-wc-text-dim/40">
                <Clock className="h-2.5 w-2.5" />
                {job.posted} &bull; {job.applicants}
              </div>
              {job.redFlag && (
                <div className="mt-1.5 flex items-start gap-1 text-[9px] text-health/60 italic">
                  <AlertTriangle className="mt-0.5 h-2.5 w-2.5 shrink-0" />
                  {job.redFlag}
                </div>
              )}
            </div>
          ))}
        </div>
        <button className="mt-3 w-full text-center text-[10px] text-gold-500 hover:text-gold-300">
          View all {items.length} quests &rarr;
        </button>
      </div>
    </div>
  );
}
