"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { builds, newestFirst, projects, skillGroups, type SkillGroupId, type SkillId, type Work } from "@/data/content";
import { useWideScreen } from "@/hooks/useWideScreen";
import { SectionHeading } from "./SectionHeading";
import { PoweredSection } from "./circuit/PoweredSection";
import { POWER_LINE } from "./circuit/SpineProvider";

type Skill = { id: SkillId; label: string; about: string; note?: string; group: SkillGroupId; topic: string };

const SKILLS: Skill[] = skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.id, topic: `${g.label} ${g.plain}` })));
const skillById = new Map(SKILLS.map((s) => [s.id, s]));
const allWork = newestFirst([...projects, ...builds]);

const POWER_INDEX = 3;
const HEADER_SPACE = 80; // room for the pinned header, plus a little air
const FIRST_SHOWN = 3; // projects shown before "Show more projects"

// On desktop both lists use the same row size, so the copper trace between two buttons in the same row is
// straight. The traces are drawn from these, so change them together with the button classes below.
const ROW_H = 46; // lg:h-[46px]
const ROW_GAP = 6; // gap-1.5
const rowY = (row: number) => row * (ROW_H + ROW_GAP) + ROW_H / 2; // the middle of a row

const OUTLINE_BTN =
  "min-h-[46px] cursor-pointer rounded-lg border border-copper bg-transparent px-[18px] text-[15.5px] font-semibold text-copper hover:bg-copper/10";
const CHIP = "min-h-11 cursor-pointer rounded-lg border px-3 py-1.5 text-left text-[15px] font-semibold";
const padLook = (on: boolean) => (on ? "border-copper bg-copper text-board" : "border-line-strong bg-pad text-ink hover:border-copper");

/** The work that uses a skill, newest first. */
const workFor = (id: SkillId): Work[] => allWork.filter((w) => w.skills.includes(id));

/** Skills matching what was typed: by name first, then by what they are or their topic ("website" finds Tailwind). */
function findSkills(query: string): Skill[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rank = (s: Skill) => {
    const at = s.label.toLowerCase().indexOf(q);
    return at < 0 ? Infinity : at;
  };
  return SKILLS.filter((s) => `${s.label} ${s.about} ${s.topic}`.toLowerCase().includes(q)).sort((a, b) => {
    const [x, y] = [rank(a), rank(b)];
    return x === y ? 0 : x - y;
  });
}

/** Runs once React has painted, so whatever just opened can be measured. */
const afterPaint = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

/**
 * Scroll something to just below the pinned header, but never far enough to power on the next
 * section (its branch would reach POWER_LINE down the screen; stay 24px above that).
 */
function scrollBelowHeader(el: Element, { instant = false } = {}) {
  let top = window.scrollY + el.getBoundingClientRect().top - HEADER_SPACE;
  const next = document.querySelector(`[data-branch="${POWER_INDEX + 1}"]`);
  if (next) top = Math.min(top, window.scrollY + next.getBoundingClientRect().top - window.innerHeight * POWER_LINE - 24);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, top), behavior: instant || reduced ? "instant" : "smooth" });
}

/** A copper trace between two columns: across, down (or up) with 45° corners, and across again. */
function Trace({ from, to, height }: { from: number; to: number; height: number }) {
  const dir = to > from ? 1 : -1;
  const c = Math.min(8, Math.abs(to - from) / 2);
  const d =
    from === to ? `M0 ${from}H36` : `M0 ${from}H${18 - c}L18 ${from + dir * c}V${to - dir * c}L${18 + c} ${to}H36`;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 36 ${height}`}
      preserveAspectRatio="none"
      className="w-full overflow-visible max-lg:hidden [@media(min-height:790px)]:sticky [@media(min-height:790px)]:top-[114px]"
      style={{ height, marginTop: 34 }}
      fill="none"
      stroke="var(--color-copper)"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * One of the three steps. On phones it's a numbered stop on a copper line down the left; on desktop
 * it's a column with a numbered heading. The `last` step uses the full width on phones, to leave room for reading.
 * `pinned` columns stay in view while the projects scroll past.
 */
function Step({ n, title, last, pinned, className = "", children }: { n: number; title: ReactNode; last?: boolean; pinned?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={`relative min-w-0 ${last ? "" : "max-lg:pb-[22px] max-lg:pl-[38px]"} ${
        pinned ? "[@media(min-width:1024px)_and_(min-height:790px)]:sticky [@media(min-width:1024px)_and_(min-height:790px)]:top-20" : ""
      } ${className}`}
    >
      {!last && <span aria-hidden="true" className="absolute -bottom-[13px] left-3 top-[13px] w-[2.5px] bg-copper lg:hidden" />}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 grid size-[26px] place-items-center rounded-full border-2 border-copper bg-board text-sm font-bold text-copper lg:hidden"
      >
        {n}
      </span>
      <h3 className={`m-0 mb-2.5 flex h-6 items-center text-base font-semibold text-copper ${last ? "max-lg:pl-[38px]" : ""}`}>
        <span aria-hidden="true" className="max-lg:hidden">{n}.&nbsp;</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-copper)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
      <path d={up ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7"} />
    </svg>
  );
}

/**
 * One project in its own labeled box: name on top, what it is, and the result along the bottom.
 * Under a `skill` it says how that skill was used. Without one (in "All projects") it stands on its own.
 */
function ProjectBox({ work, skill, open, onToggle, onPick }: { work: Work; skill?: Skill; open: boolean; onToggle: () => void; onPick: (id: SkillId) => void }) {
  const how = skill && work.how?.[skill.id];
  const Title = skill ? "h5" : "h4";
  const steps = [
    work.story ? { label: "The problem", text: work.story.problem } : { label: "What it is", text: work.summary },
    work.story && { label: "What I did", text: work.story.action },
    skill && how && { label: `How I used ${skill.label}`, text: how },
  ].filter((s) => !!s);
  const others = work.skills.filter((id) => id !== skill?.id);
  const canOpen = Boolean(!skill || work.story || how || work.href);
  const bodyId = `story-${work.id}`;

  return (
    <li data-project={work.id} tabIndex={-1} className="overflow-hidden rounded-[10px] border border-line-strong bg-pad">
      <Title className="m-0 bg-line px-4 py-3 font-display text-xl font-bold leading-tight sm:px-[18px] sm:text-[22px]">{work.title}</Title>
      <div className={`px-4 pt-3.5 sm:px-[18px] ${canOpen || work.github ? "pb-2" : "pb-3.5"}`}>
        <div id={bodyId}>
          {open ? (
            <>
              <ol className="m-0 list-none p-0">
                {steps.map((s, i) => {
                  const end = i === steps.length - 1;
                  return (
                    <li key={s.label} className="relative pb-4 pl-[30px]">
                      {!end && <span aria-hidden="true" className="absolute -bottom-2 left-[6.5px] top-3 w-[2.5px] bg-copper" />}
                      <span aria-hidden="true" className={`absolute left-0 top-1 size-[15px] rounded-full border-[2.5px] border-copper ${end ? "bg-copper" : "bg-panel"}`} />
                      <span className="block text-[15px] font-semibold leading-normal text-copper">{s.label}</span>
                      <span className="mt-px block text-[16.5px] leading-normal">{s.text}</span>
                    </li>
                  );
                })}
              </ol>
              {others.length > 0 && (
                <>
                  <span className="mb-2 block text-[15px] font-semibold text-copper">{skill ? "Also used" : "Skills used"}</span>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {others.map((id) => (
                      <li key={id}>
                        <button type="button" onClick={() => onPick(id)} className={`${CHIP} ${padLook(false)}`}>
                          {skillById.get(id)?.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {work.href && (
                <a href={work.href} className="mt-2 inline-flex min-h-11 items-center text-base font-semibold text-copper no-underline hover:underline">
                  Read case study →
                </a>
              )}
            </>
          ) : (
            <p className="m-0 text-[16.5px] leading-normal text-soft">{how ?? work.summary}</p>
          )}
        </div>
        {(canOpen || work.github) && (
          <div className="mt-1 flex flex-wrap gap-x-6">
            {canOpen && (
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={bodyId}
                className="min-h-11 cursor-pointer border-0 bg-transparent p-0 text-base font-semibold text-copper underline underline-offset-4 hover:brightness-110"
              >
                {open ? "Show less" : "Read more"}
                <span className="sr-only"> about {work.title}</span>
              </button>
            )}
            {work.github && (
              <a href={work.github} className="inline-flex min-h-11 items-center text-base font-semibold text-copper no-underline hover:underline">
                See it on GitHub<span className="sr-only">: {work.title}</span>&nbsp;<span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        )}
      </div>
      {work.result && (
        <p className="m-0 border-t border-line-strong px-4 py-[11px] text-base leading-snug sm:px-[18px]">
          <span className="font-semibold text-copper">Result:</span> {work.result}
        </p>
      )}
    </li>
  );
}

/** Every project, without choosing a skill first. Several can be open at once, so nothing above a box closes and moves it. */
function AllProjects({ open, onToggle, onPick }: { open: string[]; onToggle: (id: string) => void; onPick: (id: SkillId) => void }) {
  const list = (title: string, items: Work[]) => (
    <div>
      <h3 className="m-0 mb-3.5 text-[17px] font-semibold text-copper">{title}</h3>
      <ul className="m-0 grid list-none grid-cols-1 items-start gap-3.5 p-0 md:grid-cols-2">
        {items.map((w) => (
          <ProjectBox
            key={w.id}
            work={w}
            open={open.includes(w.id)}
            onToggle={() => onToggle(w.id)}
            onPick={onPick}
          />
        ))}
      </ul>
    </div>
  );
  return (
    <div className="mt-6 flex flex-col gap-7">
      {list("Main projects", projects)}
      {list("Smaller projects", builds)}
    </div>
  );
}

/**
 * Skills and Projects. A switch at the top chooses between "By skill" and "All projects".
 * By skill has three steps: choose a topic, choose a skill, see how I used it.
 * - The search box jumps straight to a skill. It also understands everyday words, like "website".
 * - Each project that used the skill is a labeled box. "Read more" opens its story, one at a time.
 * - The list of all skills at the bottom shows everything at once. It folds away: it starts open on
 *   desktop and closed on phones, where it's long.
 * On desktop the topic and skill lists stay in view while the projects scroll past (if the window is tall enough to fit them).
 * A link to #project-<id> from anywhere on the page opens that project under "All projects".
 */
export function SkillsAndWork() {
  const [view, setView] = useState<"skill" | "all">("skill");
  const [openInAll, setOpenInAll] = useState<string[]>([]); // projects opened in "All projects"
  const [skillId, setSkillId] = useState<SkillId>("java");
  const [query, setQuery] = useState("");
  const [openWork, setOpenWork] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [listOpen, setListOpen] = useState<boolean | null>(null); // null until the visitor opens or closes it
  const wide = useWideScreen();
  const answerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const skill = skillById.get(skillId)!;
  const group = skillGroups.find((g) => g.id === skill.group)!;
  const work = workFor(skillId);
  const shown = showAll ? work : work.slice(0, FIRST_SHOWN);
  const hidden = work.length - FIRST_SHOWN;
  const hits = findSkills(query);
  const searching = query.trim() !== "";
  const allOpen = listOpen ?? wide;

  const show = useCallback((id: SkillId) => {
    setSkillId(id);
    setOpenWork(null);
    setShowAll(false);
  }, []);

  /**
   * Pick a skill. If its answer starts above the screen (because the visitor had scrolled down), go up to it.
   * `focus` moves the keyboard there too, for buttons that are far from the answer or that disappear with it.
   */
  const pick = (id: SkillId, { focus = false, keepSearch = false } = {}) => {
    show(id);
    if (!keepSearch) setQuery("");
    afterPaint(() => {
      if (focus) nameRef.current?.focus({ preventScroll: true });
      const answer = answerRef.current;
      if (answer && answer.getBoundingClientRect().top < HEADER_SPACE - 40) scrollBelowHeader(answer);
    });
  };

  /**
   * Pick a skill from "All projects". The page gets much shorter, so move to the answer before the
   * browser paints. Otherwise the next section would be on screen for a moment and power on.
   */
  const pickFromProjects = (id: SkillId) => {
    flushSync(() => {
      setView("skill");
      show(id);
      setQuery("");
    });
    nameRef.current?.focus({ preventScroll: true });
    if (answerRef.current) scrollBelowHeader(answerRef.current, { instant: true });
  };

  const type = (value: string) => {
    setQuery(value);
    const first = findSkills(value)[0];
    if (first && first.id !== skillId) show(first.id);
  };

  const seeAll = () => {
    setListOpen(true);
    afterPaint(() => {
      if (!listRef.current) return;
      scrollBelowHeader(listRef.current);
      listRef.current.querySelector("button")?.focus({ preventScroll: true });
    });
  };

  // Links to #project-<id> ("See the project" in the Now section, or a shared link): switch to "All projects",
  // open the project and scroll to the start of this section, or to the project if it's too far down to
  // see from there. Boxes have no matching id, so the browser doesn't jump there first. Clicks are handled
  // as well as hash changes, because clicking the same link twice doesn't change the hash.
  useEffect(() => {
    const go = (hash: string) => {
      const target = allWork.find((w) => hash === `#project-${w.id}`);
      if (!target) return;
      setView("all");
      setOpenInAll((ids) => (ids.includes(target.id) ? ids : [...ids, target.id]));
      afterPaint(() => {
        const section = document.getElementById("work");
        const box = section?.querySelector<HTMLElement>(`[data-project="${target.id}"]`);
        if (!section || !box) return;
        box.focus({ preventScroll: true });
        const down = box.getBoundingClientRect().top - section.getBoundingClientRect().top;
        scrollBelowHeader(down + HEADER_SPACE < window.innerHeight * 0.75 ? section : box);
      });
    };
    const onHash = () => go(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#project-"]') : null;
      if (link && link.hash === window.location.hash) go(link.hash);
    };
    const first = setTimeout(onHash, 0);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(first);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const topicY = rowY(skillGroups.findIndex((g) => g.id === group.id));
  const skillY = rowY(group.skills.findIndex((s) => s.id === skillId));
  const traceH = Math.max(skillGroups.length, group.skills.length) * (ROW_H + ROW_GAP);

  // The matching skills: under the search box on desktop, in place of steps 1 and 2 on phones.
  const hitChips = (list: Skill[]) => (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {list.map((s) => (
        <li key={s.id}>
          <button type="button" aria-pressed={s.id === skillId} onClick={() => pick(s.id, { keepSearch: true })} className={`${CHIP} ${padLook(s.id === skillId)}`}>
            {s.label}
          </button>
        </li>
      ))}
    </ul>
  );
  const otherHits = hits.filter((s) => s.id !== skillId).slice(0, 3);
  const found = hits.length > 0;

  return (
    <PoweredSection index={POWER_INDEX} id="work" className="flex flex-col">
      <SectionHeading eyebrow="A3 · Skill matrix" title="Skills and Projects" badgeFor={POWER_INDEX} />
      <p className="m-0 mt-2 text-[17px] leading-relaxed text-muted">Look for a skill, or see every project.</p>

      <div role="group" aria-label="Choose what to see" className="mt-6 flex gap-1 rounded-xl border border-copper bg-panel p-1 sm:w-[420px]">
        {(
          [
            ["skill", "By skill"],
            ["all", `All ${allWork.length} projects`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className={`min-h-[52px] flex-1 cursor-pointer whitespace-nowrap rounded-lg border-0 px-2 text-base font-semibold sm:text-[17px] ${
              view === id ? "bg-copper text-board" : "bg-transparent text-ink hover:text-copper"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {view === "all" ? (
        <AllProjects
          open={openInAll}
          onToggle={(id) => setOpenInAll((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))}
          onPick={pickFromProjects}
        />
      ) : (
        <>
          {/* Search */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <div className="relative sm:w-[480px]">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-copper)" strokeWidth="2.4" strokeLinecap="round" className="pointer-events-none absolute left-4 top-[18px]">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5L21 21" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => type(e.target.value)}
                onKeyDown={(e: KeyboardEvent) => {
                  if (e.key === "Escape") setQuery("");
                }}
                aria-label="Find a skill"
                placeholder={wide ? "Know the skill? Type it here" : "Type a skill"}
                autoComplete="off"
                enterKeyHint="search"
                className="h-[54px] w-full rounded-[10px] border border-copper bg-panel pl-11 pr-12 text-[17px] text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-copper"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear the search" className="absolute right-1 top-1 grid size-[46px] cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-lg text-ink hover:text-copper">
                  ✕
                </button>
              )}
            </div>
            <button type="button" onClick={seeAll} className={`${OUTLINE_BTN} min-h-[54px] flex-none`}>
              See all {SKILLS.length} skills <span aria-hidden="true">↓</span>
            </button>
          </div>
          {searching && !found && (
            <p className="m-0 mt-3.5 text-[15.5px] leading-normal text-soft">That one isn’t on my list. Try another word, like “website” or “database”.</p>
          )}
          {otherHits.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 max-lg:hidden">
              <span className="text-[15.5px] text-soft">Also matches:</span>
              {hitChips(otherHits)}
            </div>
          )}
          <p role="status" className="sr-only">
            {searching && !found ? "No matching skills" : `${skill.label}: ${work.length} ${work.length === 1 ? "project" : "projects"}`}
          </p>

          {/* The three steps */}
          <div className="mt-6 lg:grid lg:grid-cols-[200px_28px_240px_28px_minmax(0,1fr)] lg:items-start xl:grid-cols-[214px_36px_264px_36px_minmax(0,1fr)]">
            {found && (
              <Step n={1} title="Matching skills" className="lg:hidden">
                {hitChips(hits)}
              </Step>
            )}
            <Step n={1} title="Choose a topic" pinned className={found ? "max-lg:hidden" : ""}>
              {/* On the narrowest phones it stretches over the copper line, so the longer topic names fit. */}
              <div className="relative max-[380px]:-ml-[38px] lg:hidden">
                <select
                  aria-label="Topic"
                  value={group.id}
                  onChange={(e) => pick(skillGroups.find((g) => g.id === e.target.value)!.skills[0].id)}
                  className="h-[54px] w-full cursor-pointer appearance-none rounded-[10px] border border-copper bg-panel pl-3.5 pr-11 text-lg font-semibold text-ink max-[380px]:pr-9 max-[380px]:text-base focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-copper"
                >
                  {skillGroups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-[17px]">
                  <Chevron />
                </span>
              </div>
              <ul className="m-0 hidden list-none flex-col gap-1.5 p-0 lg:flex">
                {skillGroups.map((g) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      aria-pressed={g.id === group.id}
                      onClick={() => pick(g.skills[0].id)}
                      className={`block h-[46px] w-full cursor-pointer rounded-lg border px-3.5 text-left text-base font-semibold ${padLook(g.id === group.id)}`}
                    >
                      {g.label}
                    </button>
                  </li>
                ))}
              </ul>
            </Step>
            <Trace from={topicY} to={skillY} height={traceH} />
            <Step n={2} title="Choose a skill" pinned className={found ? "max-lg:hidden" : ""}>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:flex-col lg:gap-1.5">
                {group.skills.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-pressed={s.id === skillId}
                      onClick={() => pick(s.id)}
                      className={`${CHIP} lg:block lg:h-[46px] lg:w-full lg:whitespace-nowrap lg:px-3.5 lg:text-left ${padLook(s.id === skillId)}`}
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </Step>
            <Trace from={skillY} to={rowY(0)} height={traceH} />
            <div ref={answerRef} className="min-w-0">
              <Step n={found ? 2 : 3} title="See how I used it" last>
                <div className="rounded-[10px] border border-copper bg-panel px-3 pb-3 pt-3.5 sm:px-6 sm:pb-5 sm:pt-[22px] lg:min-h-[398px]">
                  <h4 ref={nameRef} tabIndex={-1} className="m-0 font-display text-[25px] font-bold leading-tight sm:text-[32px]">
                    {skill.label}
                  </h4>
                  <p className="m-0 mb-4 mt-1 text-[16.5px] leading-normal text-soft">{skill.about}</p>
                  {work.length === 0 && <p className="m-0 text-base leading-relaxed text-soft">{skill.note ?? "It isn’t part of a project on this page yet."}</p>}
                  <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                    {shown.map((w) => (
                      <ProjectBox
                        key={w.id}
                        work={w}
                        skill={skill}
                        open={openWork === w.id}
                        onToggle={() => setOpenWork(openWork === w.id ? null : w.id)}
                        onPick={(id) => pick(id, { focus: true })}
                      />
                    ))}
                  </ul>
                  {hidden > 0 && (
                    <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className={`${OUTLINE_BTN} mt-3.5`}>
                      {showAll ? "Show fewer projects" : `Show ${hidden} more ${hidden === 1 ? "project" : "projects"}`}
                    </button>
                  )}
                </div>
              </Step>
            </div>
          </div>

          {/* Every skill at once. Until the visitor opens or closes it, CSS decides (open from 1024px up), so nothing jumps on load. */}
          <div ref={listRef} className="mt-8 lg:mt-10">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={allOpen}
                aria-controls="all-skills"
                onClick={() => setListOpen(!allOpen)}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 rounded-[10px] border border-line-strong bg-panel px-3.5 py-2.5 text-left text-ink hover:border-copper sm:px-[18px]"
              >
                <span className="font-display text-[21px] font-bold leading-tight sm:text-[25px]">All {SKILLS.length} skills</span>
                <span aria-hidden="true" className="flex items-center gap-2.5 text-base font-semibold text-copper">
                  {allOpen ? "Hide" : "Show"}
                  <Chevron up={allOpen} />
                </span>
              </button>
            </h3>
            <div id="all-skills" className={listOpen === null ? "hidden lg:block" : listOpen ? "" : "hidden"}>
              <p className="m-0 my-3.5 text-[15.5px] leading-normal text-muted">Pick any skill to see how I used it.</p>
              <div className="grid gap-x-4 lg:grid-cols-4 lg:gap-y-6 xl:grid-cols-7">
                {skillGroups.map((g) => (
                  <div key={g.id} className="min-w-0 border-t border-line-strong pb-4 pt-3 lg:pb-0">
                    <h4 className="m-0 mb-2 text-base font-semibold leading-snug lg:mb-1.5 lg:text-[15px]">{g.label}</h4>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:flex-col lg:gap-0">
                      {g.skills.map((s) => {
                        const on = s.id === skillId;
                        return (
                          <li key={s.id}>
                            <button
                              type="button"
                              aria-pressed={on}
                              onClick={() => pick(s.id, { focus: true })}
                              className={`${CHIP} flex items-center gap-2 lg:-ml-2 lg:min-h-8 lg:w-[calc(100%+8px)] lg:items-baseline lg:rounded-md lg:border-0 lg:px-2 lg:py-1 lg:text-left lg:leading-snug ${padLook(on)} ${
                                on ? "" : "lg:bg-transparent lg:font-normal lg:text-soft lg:hover:text-copper"
                              }`}
                            >
                              <span aria-hidden="true" className={`size-2 flex-none rounded-full lg:-translate-y-px ${on ? "bg-led" : "bg-line-strong"}`} />
                              <span className="min-w-0">{s.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </PoweredSection>
  );
}
