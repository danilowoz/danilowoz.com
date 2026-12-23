import { useDeferredValue, useEffect, useState } from "react";
// @ts-ignore: plain JavaScript on purpose, it is the same file the page offers as a download
import { CUTOFF, MIN_CHARS, readSpam } from "../../data/sans-spam/sans-spam.js";

const FONT = '"Sans Spam"';

const SAMPLES = [
  {
    name: "Hard sell",
    from: "Slim Formula <offers@example.com>",
    subject: "Congratulations once again!",
    body: "Dear valued customer, congratulations once again!\nYou have been selected for a free quote on our fat loss formula.\nIt only takes 2 minutes to see if you qualify, but the offer ends tonight.\nContact us today to claim your discount before it is gone!!!",
  },
  {
    name: "Scam letter",
    from: "Dr. Thomas Reed <thomas.reed@example.org>",
    subject: "Urgent business proposal",
    body: "Dear Sir, I am contacting you with an urgent business proposal.\nMy late client left the total sum of five million united states dollars.\nThey are in a foreign account, and I solicit for your assistance.\nRest assured that this transaction is 100% risk free.\nKindly reply with your full names and telephone number.",
  },
  {
    name: "Summer sale",
    from: "The Corner Store <hello@example.com>",
    subject: "Our summer sale starts today",
    body: "Big news: our summer sale starts today.\nEverything in the store is 20% off until Sunday, and members get free shipping.\nTake a look at the new arrivals, pick your favorites and use the code SUMMER at checkout.\nSee you there.",
  },
  {
    name: "Product update",
    from: "Acme <updates@example.com>",
    subject: "New this week: log filters and exports",
    body: "We shipped a new version of the dashboard this week.\nYou can now filter the logs by date and export them as a file, and the settings page loads faster.\nThanks to everyone who sent feedback during the beta.\nIf something looks off, reply to this message and we will take a look.",
  },
];

type Reading = number | "short" | "not-english" | "no-font" | "loading";

const NO_VERDICT: Record<Exclude<Reading, number>, [string, string]> = {
  loading: ["Loading the font…", ""],
  short: [
    "Too short to judge",
    `Keep writing. The font needs ${MIN_CHARS} characters to judge a text.`,
  ],
  "not-english": [
    "No verdict",
    "The font only judges English prose. This text has too few common English words.",
  ],
  "no-font": ["No verdict", "The font didn’t load."],
};

const units = new Intl.NumberFormat("en-US");

// The gauge runs from two cutoffs narrower to four cutoffs wider: most texts land inside it.
const SCALE = [-2 * CUTOFF, 4 * CUTOFF];
const place = (width: number) =>
  `${1 + (98 * (Math.min(Math.max(width, SCALE[0]), SCALE[1]) - SCALE[0])) / (SCALE[1] - SCALE[0])}%`;

const Switch = ({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    className="ss-switch"
    onClick={() => onChange(!on)}
  >
    <span className="ss-switch_track" aria-hidden />
    {label}
  </button>
);

export const Tester = () => {
  const [sample, setSample] = useState(SAMPLES[0]);
  const [subject, setSubject] = useState(sample.subject);
  const [body, setBody] = useState(sample.body);
  const [underlines, setUnderlines] = useState(true);
  const [width, setWidth] = useState(false);
  const measured = useDeferredValue(body);
  const [reading, setReading] = useState<Reading>("loading");

  useEffect(() => {
    let stopped = false;
    const measure = () => {
      if (!stopped) setReading(readSpam(measured, FONT));
    };
    // Measure once the font is there. If it fails to load, the reading says so.
    document.fonts.load(`1em ${FONT}`).then(measure, measure);
    return () => {
      stopped = true;
    };
  }, [measured]);

  const pick = (next: (typeof SAMPLES)[number]) => {
    setSample(next);
    setSubject(next.subject);
    setBody(next.body);
  };

  const judged = typeof reading === "number";
  const state = judged ? (reading > CUTOFF ? "spam" : "clear") : "none";
  const [label, detail] = judged
    ? [
        reading > CUTOFF ? "Reads like spam" : "Not flagged",
        `Width change: ${units.format(Math.abs(reading))} font units ${reading < 0 ? "narrower" : "wider"}. Flagged above ${units.format(CUTOFF)}.`,
      ]
    : NO_VERDICT[reading];

  return (
    <div className="ss-tester">
      <div className="ss-options text-small">
        <div className="ss-samples" role="group" aria-label="Sample emails">
          {SAMPLES.map((option) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={body === option.body}
              onClick={() => pick(option)}
            >
              {option.name}
            </button>
          ))}
        </div>
        <div className="ss-switches">
          <Switch label="Underlines" on={underlines} onChange={setUnderlines} />
          <Switch label="Width change" on={width} onChange={setWidth} />
        </div>
      </div>

      <div className="ss-mail">
        {/* The font's own features do the work: the switches only turn them on and off. */}
        <div
          className="ss-message"
          style={{
            fontFeatureSettings: `"calt" ${+underlines}, "rclt" ${+underlines}, "SPAM" ${+width}`,
          }}
        >
          <div className="ss-message_head">
            <div className="ss-message_row">
              <span className="ss-message_label text-small">From</span>
              <span translate="no">{sample.from}</span>
            </div>
            <label className="ss-message_row">
              <span className="ss-message_label text-small">Subject</span>
              <input
                spellCheck={false}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
              />
            </label>
          </div>
          <textarea
            aria-label="Email body"
            spellCheck={false}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>

        {/* The line under the email is the gauge: red past the cutoff, with a mark where this text
            stands. It repeats what the words under it say, so screen readers skip it. */}
        <div className="ss-gauge" aria-hidden data-state={state}>
          <span className="ss-gauge_zone" style={{ left: place(CUTOFF) }} />
          {judged && (
            <span
              className="ss-gauge_needle"
              style={{ left: place(reading) }}
            />
          )}
        </div>

        <p className="ss-verdict">
          {/* Only the verdict is announced: the number beside it changes with every key. */}
          <span
            role="status"
            className="ss-verdict_label text-medium"
            data-state={state}
          >
            {label}
          </span>
          <span className="text-small color-2">{detail}</span>
        </p>
      </div>
    </div>
  );
};
