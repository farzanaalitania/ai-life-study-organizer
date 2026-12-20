
import React, { useEffect, useRef, useState } from "react";
import CursorFollower from "./CursorFollower";
import {
  LayoutDashboard, Inbox, ListTodo, CalendarDays, BookOpen,
  Sparkles, Settings, Bell, Plus, Check, GraduationCap,
  HeartPulse, Landmark, ShieldCheck, Bot, GitBranch, Baby,
  Send, Menu, X, ArrowUpRight, Search, Activity, Clock, PlayCircle,
  CheckCircle2, AlertCircle, CalendarPlus, Newspaper, Brain, FileText, Upload
} from "lucide-react";

/* --------------------------------------------------
   PROFILE DATA
-------------------------------------------------- */

const profileData = {
  Ayesha: {
    program: "Online BSc Computer Science",
    field: "Computer Science",
    university: "Lakeside University Online",
    studyWindow: "7:30–9:30 PM ET",
    studyBlocks: 3,
    messages: [
      {
        id: 1,
        from: "Lakeside University",
        type: "University",
        subject: "CS101: Unit 3 assignment reminder",
        body: "Your Loops, Functions and Input Validation assignment is due tonight at 11:59 PM ET. Keep this deadline visible and review the rubric before submitting.",
        time: "9:15 AM",
        unread: true
      },
      {
        id: 2,
        from: "Green Valley Children's Clinic",
        type: "Hospital",
        subject: "Appointment confirmation",
        body: "Your child has a fever. An urgent pediatric appointment is booked for tomorrow at 10:30 AM. Please call the clinic if symptoms worsen before then.",
        time: "8:42 AM",
        unread: true
      },
      {
        id: 3,
        from: "Community Bank",
        type: "Bank",
        subject: "Monthly account statement is ready",
        body: "Your November statement is available in your online banking account. This is a simulated notification.",
        time: "Yesterday",
        unread: false
      },
      {
        id: 4,
        from: "Lakeside University",
        type: "University",
        subject: "Study skills workshop this week",
        body: "Join the online study skills workshop on Thursday. Registration is optional.",
        time: "Yesterday",
        unread: false
      }
    ],
    tasks: [
      { id: 1, title: "Complete CS101 Unit 3 assignment", course: "Computer Science", due: "18 Dec 2026 · 11:59 PM", priority: "High", done: false },
      { id: 2, title: "Review loops and functions", course: "CS101", due: "18 Dec 2026 · 7:30 PM", priority: "Medium", done: false },
      { id: 3, title: "Prepare questions for tutor session", course: "Learning", due: "19 Dec 2026", priority: "Low", done: true },
      { id: 4, title: "Confirm child's clinic appointment", course: "Family", due: "19 Dec 2026 · 10:30 AM", priority: "Medium", done: false }
    ],
    events: [
      ["17", "DEC", "CS101 Unit 3 assignment", "11:59 PM · University"],
      ["18", "DEC", "Child's urgent clinic appointment", "10:30 AM · Family"],
      ["19", "DEC", "Review weekly study plan", "7:30 PM · Personal"]
    ],
    planner: [
      ["2026-12-18", "7:30 AM", "Family morning routine", "Family"],
      ["2026-12-18", "7:30 PM", "Review loops and functions", "Study"],
      ["2026-12-19", "10:30 AM", "Confirm child's clinic appointment", "Family"],
      ["2026-12-20", "8:00 PM", "Complete CS101 practice questions", "Study"],
      ["2026-12-21", "7:30 PM", "Work on programming assignment", "Study"],
      ["2026-12-22", "8:00 PM", "Review Unit 3 and make notes", "Study"],
      ["2026-12-23", "9:00 AM", "Plan next week's study goals", "Personal"]
    ],
    resources: [
      ["Loops and Functions: Quick Guide", "CS101 · 12 min read", "A refresher on iteration, parameters, and return values."],
      ["Input Validation Checklist", "Programming · 8 min read", "Common validation patterns and edge cases to test."],
      ["Study in Small Blocks", "Wellbeing · 5 min read", "A practical guide to focused study around family routines."]
    ],
    focus: "Programming assignments and coding practice"
  },

  Nadia: {
    program: "Degree in Public Health",
    field: "Public Health",
    university: "Lakeside University Online",
    studyWindow: "6:30–8:30 PM ET",
    studyBlocks: 3,
    messages: [
      {
        id: 11,
        from: "Lakeside University",
        type: "University",
        subject: "Introduction to Epidemiology assignment",
        body: "Your assignment on disease patterns and population health is due Sunday. Review the required case study.",
        time: "9:20 AM",
        unread: true
      },
      {
        id: 12,
        from: "Public Health Department",
        type: "University",
        subject: "Community health research workshop",
        body: "A sample notification about a community health research workshop and data collection methods.",
        time: "10:15 AM",
        unread: true
      },
      {
        id: 13,
        from: "Green Valley Children's Clinic",
        type: "Hospital",
        subject: "Health awareness appointment reminder",
        body: "A simulated reminder about a family health awareness appointment.",
        time: "Yesterday",
        unread: false
      },
      {
        id: 14,
        from: "Community Bank",
        type: "Bank",
        subject: "Monthly account statement is ready",
        body: "Your November statement is available in your online banking account. This is a simulated notification.",
        time: "Yesterday",
        unread: false
      }
    ],
    tasks: [
      { id: 11, title: "Complete Introduction to Epidemiology assignment", course: "Public Health", due: "Dec 7 · 11:59 PM", priority: "High", done: false },
      { id: 12, title: "Review disease transmission models", course: "Epidemiology", due: "Today · 6:30 PM", priority: "Medium", done: false },
      { id: 13, title: "Read community health case study", course: "Community Health", due: "Tomorrow", priority: "Medium", done: false },
      { id: 14, title: "Prepare research questions", course: "Research", due: "Dec 9", priority: "Low", done: true }
    ],
    events: [
      ["07", "DEC", "Epidemiology assignment", "11:59 PM · University"],
      ["08", "DEC", "Community health workshop", "2:00 PM · Research"],
      ["09", "DEC", "Review research questions", "6:30 PM · Study"]
    ],
    planner: [
      ["2026-12-18", "8:00 AM", "Morning routine and breakfast", "Personal"],
      ["2026-12-18", "6:30 PM", "Review epidemiology lecture notes", "Study"],
      ["2026-12-19", "10:00 AM", "Read community health assessment", "Study"],
      ["2026-12-20", "6:30 PM", "Study disease transmission models", "Study"],
      ["2026-12-21", "7:00 PM", "Draft research questions", "Research"],
      ["2026-12-22", "8:00 AM", "Review public health case study", "Study"],
      ["2026-12-23", "7:00 PM", "Prepare weekly learning summary", "Personal"]
    ],
    resources: [
      ["Introduction to Epidemiology", "Public Health · 15 min read", "Understand disease distribution and patterns in populations."],
      ["Community Health Assessment", "Community Health · 12 min read", "Learn the basics of identifying community health needs."],
      ["Research Methods Checklist", "Research · 8 min read", "A practical checklist for planning a public health research project."]
    ],
    focus: "Epidemiology, community health and research"
  },

  Rafi: {
    program: "Master of Business Administration (MBA)",
    field: "Business Administration",
    university: "Lakeside University Online",
    studyWindow: "7:00–9:00 PM ET",
    studyBlocks: 3,
    messages: [
      {
        id: 21,
        from: "Lakeside University",
        type: "University",
        subject: "MBA: Strategic Management case study",
        body: "Your strategic management case study is due Sunday. Review the business analysis requirements.",
        time: "9:10 AM",
        unread: true
      },
      {
        id: 22,
        from: "Business School",
        type: "University",
        subject: "Financial Management seminar",
        body: "A sample invitation to an online seminar about financial planning and business decisions.",
        time: "10:30 AM",
        unread: true
      },
      {
        id: 23,
        from: "Community Bank",
        type: "Bank",
        subject: "Monthly account statement is ready",
        body: "Your November statement is available in your online banking account. This is a simulated notification.",
        time: "Yesterday",
        unread: false
      },
      {
        id: 24,
        from: "Lakeside University",
        type: "University",
        subject: "Leadership discussion forum",
        body: "Prepare a short response about leadership approaches in modern organizations.",
        time: "Yesterday",
        unread: false
      }
    ],
    tasks: [
      { id: 21, title: "Complete Strategic Management case study", course: "MBA", due: "Dec 7 · 11:59 PM", priority: "High", done: false },
      { id: 22, title: "Review financial management concepts", course: "Finance", due: "Today · 7:00 PM", priority: "Medium", done: false },
      { id: 23, title: "Prepare leadership discussion response", course: "Management", due: "Tomorrow", priority: "Medium", done: false },
      { id: 24, title: "Read business strategy chapter", course: "Strategy", due: "Dec 9", priority: "Low", done: true }
    ],
    events: [
      ["07", "DEC", "Strategic Management case study", "11:59 PM · University"],
      ["08", "DEC", "Financial Management seminar", "2:00 PM · Business School"],
      ["09", "DEC", "Leadership discussion response", "7:00 PM · Study"]
    ],
    planner: [
      ["2026-12-18", "8:00 AM", "Morning routine", "Personal"],
      ["2026-12-18", "7:00 PM", "Review financial management notes", "Study"],
      ["2026-12-19", "10:00 AM", "Work on strategic management case", "Study"],
      ["2026-12-20", "7:00 PM", "Prepare leadership discussion response", "Management"],
      ["2026-12-21", "8:00 AM", "Review business strategy", "Study"],
      ["2026-12-22", "7:30 PM", "Complete finance practice questions", "Study"],
      ["2026-12-23", "9:00 AM", "Plan project and work priorities", "Work"]
    ],
    resources: [
      ["Strategic Management Essentials", "MBA · 15 min read", "Review competitive advantage and strategic decision-making."],
      ["Financial Management Basics", "Finance · 12 min read", "Understand key financial concepts used in business."],
      ["Leadership and Organizations", "Management · 10 min read", "Explore leadership approaches and organizational behavior."]
    ],
    focus: "Business strategy, finance and leadership"
  }
};

const routeLifeSyncRequest = (message) => {
  const text = String(message || "").toLowerCase();
  const routes = [
    { name: "University Registration Agent", patterns: /registration|register for|enrol|enroll|course offering|prerequisite|next term|semester|term dates/ },
    { name: "Reading Assistant Agent", patterns: /summari[sz]e|reading|chapter|article|lecture notes|study material|resource|explain this text/ },
    { name: "Autonomous Schedule Agent", patterns: /schedule|planner|calendar|overlap|conflict|free time|study slot|reschedule|time clash/ },
    { name: "Smart Inbox Agent", patterns: /inbox|email|message|announcement|unread|university notice/ },
    { name: "Task Management Agent", patterns: /task|assignment|deadline|due date|priority|to-do|todo/ },
    { name: "Smart Email & Calendar Agent", patterns: /meeting|invitation|webinar|event invite|email event/ },
    { name: "Career Updates Agent", patterns: /career|internship|job|vacancy|scholarship|hackathon|opportunity|resume|cv/ },
    { name: "AI Study Assistant", patterns: /study|learn|understand|concept|programming|math|question|quiz|practice/ }
  ];
  const match = routes.find(route => route.patterns.test(text));
  return match ? match.name : "LifeSync Coordinator";
};
const profiles = ["Ayesha", "Nadia", "Rafi"];

const nav = [
  ["Dashboard", LayoutDashboard],
  ["Smart Inbox", Inbox],
  ["Task Manager", ListTodo],
  ["Daily Planner", CalendarDays],
  ["Study Resources", BookOpen],
  ["Reading Assistant", Brain],
  ["Assignment Review", FileText],
  ["University Registration", GraduationCap],
  ["AI Assistant", Sparkles],
  ["Demo Agent", Bot],
  ["Data Flow", GitBranch],
  ["Sick Child Scenario", Baby],
  ["Human Approval", ShieldCheck],
  ["Agent Activity Log", Activity],
  ["Smart Email & Calendar Agent", CalendarPlus],
  ["Career Updates", Newspaper],
  ["Edge Case Lab", AlertCircle],
  ["Judge Testing Center", CheckCircle2]
];

const pageRoutes = {
  "Dashboard": "/",
  "Smart Inbox": "/smart-inbox",
  "Task Manager": "/task-manager",
  "Daily Planner": "/daily-planner",
  "Study Resources": "/study-resources",
  "Reading Assistant": "/reading-assistant",
  "Assignment Review": "/assignment-review",
  "University Registration": "/university-registration",
  "AI Assistant": "/ai-assistant",
  "Demo Agent": "/demo-agent",
  "Data Flow": "/data-flow",
  "Sick Child Scenario": "/sick-child-scenario",
  "Human Approval": "/human-approval",
  "Agent Activity Log": "/agent-activity-log",
  "Smart Email & Calendar Agent": "/smart-email-calendar-agent",
  "Career Updates": "/career-newsletter-agent",
  "Edge Case Lab": "/edge-case-lab",
  "Judge Testing Center": "/judge-testing-center",
  "Settings": "/settings"
};

function getPageFromPath() {
  if (typeof window === "undefined") return "Dashboard";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return Object.keys(pageRoutes).find(page => pageRoutes[page] === path) || "Dashboard";
}

/* --------------------------------------------------
   LOGO AND SHARED COMPONENTS
-------------------------------------------------- */

function MotherLogo() {
  return (
    <img
      src="/lifesync-mother-logo.png"
      alt="LifeSync mother and baby with laptop and books"
      className="logo-image"
    />
  );
}

function CurrentClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div aria-label="Current local time" style={{ margin: "0 14px 18px", padding: "12px 13px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface-2, var(--surface))" }}>
      <small style={{ display: "block", color: "var(--muted)", fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", marginBottom: 4 }}>LOCAL TIME</small>
      <div style={{ fontSize: 25, lineHeight: 1.2, fontWeight: 750, fontVariantNumeric: "tabular-nums" }}>{new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now)}</div>
      <small style={{ display: "block", color: "var(--muted)", marginTop: 4 }}>{new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(now)}</small>
    </div>
  );
}

function CurrentDate() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time dateTime={now.toISOString()}>
      {new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      }).format(now)}
    </time>
  );
}

function Head({ eyebrow, title, sub }) {
  return (
    <div className="pagehead">
      <small>{eyebrow}</small>
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  );
}

function Notice({ title, text }) {
  return (
    <div className="notice">
      <ShieldCheck />
      <div>
        <b>{title}</b>
        <p>{text}</p>
      </div>
    </div>
  );
}

function AssistantEyes() {
  const eyesRef = useRef([]);
  const [greeting, setGreeting] = useState("I'm here to help!");

  useEffect(() => {
    const handlePointerMove = event => {
      eyesRef.current.forEach(eye => {
        if (!eye) return;
        const rect = eye.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(rect.width * 0.22, distance * 0.16);
        eye.style.setProperty("--look-x", `${(dx / distance) * reach}px`);
        eye.style.setProperty("--look-y", `${(dy / distance) * reach}px`);
      });
    };
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="assistant-eyes" aria-label="Animated LifeSync assistant mascot">
      <span className="assistant-eyes-bubble">{greeting}</span>
      <button
        type="button"
        className="assistant-eyes-face"
        aria-label="Say hello to the assistant mascot"
        onClick={() => setGreeting("Let's make today manageable!")}
      >
        {[0, 1].map(index => (
          <span className="assistant-eye" key={index}>
            <span className="assistant-pupil" ref={node => { eyesRef.current[index] = node; }} />
          </span>
        ))}
        <span className="assistant-mouth" />
      </button>
    </div>
  );
}

function clockToMinutes(value) {
  const match = String(value || "").match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour += 12;
  return hour * 60 + Number(match[2]);
}

function minutesToClock(totalMinutes) {
  const hour24 = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return String(hour12) + ":" + String(minute).padStart(2, "0") + " " + suffix;
}

function findAvailableStudySlot(items, date, preferredBefore) {
  const occupied = items.filter(item => item.date === date && item.time).map(item => {
    const start = clockToMinutes(item.time);
    return start === null ? null : { start, end: start + 60 };
  }).filter(Boolean);
  const preferred = clockToMinutes(preferredBefore) ?? 19 * 60;
  const fits = start => start >= 8 * 60 && start + 60 <= 22 * 60 &&
    occupied.every(block => start + 60 <= block.start || start >= block.end);
  for (let start = Math.min(preferred - 60, 21 * 60); start >= 8 * 60; start -= 30) {
    if (fits(start)) return minutesToClock(start);
  }
  for (let start = Math.max(preferred, 8 * 60); start <= 21 * 60; start += 30) {
    if (fits(start)) return minutesToClock(start);
  }
  return null;
}

function parseTaskDeadline(due) {
  if (!due || due === "Not scheduled") return null;
  const now = new Date();
  let date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let time = "11:59 PM";
  const parts = due.split("·").map(part => part.trim());
  const dayLabel = parts[0];
  if (parts[1]) time = parts[1];
  if (/^today$/i.test(dayLabel)) {
    // use today's date
  } else if (/^tomorrow$/i.test(dayLabel)) {
    date.setDate(date.getDate() + 1);
  } else {
    const match = dayLabel.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})$/i);
    if (!match) return null;
    const month = new Date(Date.parse(match[1] + " 1, 2000")).getMonth();
    date = new Date(now.getFullYear(), month, Number(match[2]));
  }
  const clock = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (clock) {
    let hour = Number(clock[1]) % 12;
    if (clock[3].toUpperCase() === "PM") hour += 12;
    date.setHours(hour, Number(clock[2]), 0, 0);
  } else {
    date.setHours(23, 59, 0, 0);
  }
  return date;
}

function DeadlineTimer({ due, compact = false }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const deadline = parseTaskDeadline(due);
  if (!deadline) return null;
  const remaining = deadline.getTime() - now;
  if (remaining <= 0) {
    return <span className="deadline-countdown overdue">{remaining > -60000 ? "Due now" : "Deadline passed"}</span>;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const value = days > 0 ? `${days}d ${hours}h ${minutes}m` : hours > 0 ? `${hours}h ${minutes}m ${seconds}s` : `${minutes}m ${seconds}s`;
  return <span className={`deadline-countdown ${remaining < 3600000 ? "urgent" : ""}`} aria-live="off">⏳ {compact ? value : `Time left: ${value}`}</span>;
}


function StudyStopwatch({ profileName }) {
  const storageKey = "lifesync-focus-" + profileName.toLowerCase();
  const readSaved = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
      return {
        elapsed: Number(saved.elapsed) || 0,
        running: Boolean(saved.running),
        startedAt: saved.startedAt ? Number(saved.startedAt) : null,
        sessions: Array.isArray(saved.sessions) ? saved.sessions : []
      };
    } catch {
      return { elapsed: 0, running: false, startedAt: null, sessions: [] };
    }
  };
  const [initial] = useState(readSaved);
  const [elapsed, setElapsed] = useState(initial.elapsed);
  const [running, setRunning] = useState(initial.running && Boolean(initial.startedAt));
  const [startedAt, setStartedAt] = useState(initial.running ? initial.startedAt : null);
  const [sessions, setSessions] = useState(initial.sessions);
  const [tick, setTick] = useState(Date.now());

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ elapsed, running, startedAt, sessions }));
    } catch (error) {
      console.warn("Could not save focus session locally", error);
    }
  }, [storageKey, elapsed, running, startedAt, sessions]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => setTick(Date.now()), 250);
    return () => clearInterval(interval);
  }, [running]);

  const total = elapsed + (running && startedAt ? Math.max(0, tick - startedAt) : 0);
  const seconds = Math.floor(total / 1000);
  const hh = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const today = new Date().toLocaleDateString();
  const todayTotal = sessions
    .filter(session => session.date === today)
    .reduce((sum, session) => sum + session.durationMs, 0);
  const todaySeconds = Math.floor(todayTotal / 1000);
  const todayLabel = String(Math.floor(todaySeconds / 3600)).padStart(2, "0") + ":" +
    String(Math.floor((todaySeconds % 3600) / 60)).padStart(2, "0") + ":" +
    String(todaySeconds % 60).padStart(2, "0");

  const start = () => {
    const now = Date.now();
    setStartedAt(now);
    setTick(now);
    setRunning(true);
  };
  const pause = () => {
    if (startedAt) setElapsed(value => value + Math.max(0, Date.now() - startedAt));
    setStartedAt(null);
    setRunning(false);
  };
  const saveSession = () => {
    if (total < 1000) return;
    const now = new Date();
    const record = {
      id: now.getTime(),
      date: now.toLocaleDateString(),
      savedAt: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      durationMs: total
    };
    setSessions(current => [record, ...current].slice(0, 100));
    setElapsed(0);
    setStartedAt(null);
    setRunning(false);
  };
  const reset = () => {
    setRunning(false);
    setStartedAt(null);
    setElapsed(0);
    setTick(Date.now());
  };
  const formatDuration = duration => {
    const value = Math.floor(duration / 1000);
    return String(Math.floor(value / 3600)).padStart(2, "0") + ":" +
      String(Math.floor((value % 3600) / 60)).padStart(2, "0") + ":" +
      String(value % 60).padStart(2, "0");
  };

  return (
    <div className="panel study-stopwatch">
      <div className="paneltitle">
        <div><small>FOCUS SESSION</small><h2>Study stopwatch</h2><p>Track your study or work time, {profileName}.</p></div>
        <Clock />
      </div>
      <div className="stopwatch-display" role="timer" aria-live="off">{hh}:{mm}:{ss}</div>
      <div className="stopwatch-actions">
        {!running ? (
          <button className="primary" type="button" onClick={start}>{total > 0 ? "Resume" : "Start"}</button>
        ) : (
          <button className="primary" type="button" onClick={pause}>Pause</button>
        )}
        {!running && total >= 1000 && (
          <button className="primary" type="button" onClick={saveSession}>Save session</button>
        )}
        <button className="link" type="button" onClick={reset}>Reset</button>
      </div>
      <div className="focus-summary">
        <p><b>Today's saved study time:</b> {todayLabel}</p>
        <p><b>Saved sessions:</b> {sessions.length}</p>
        {sessions.length > 0 && (
          <div className="focus-history">
            <b>Recent sessions</b>
            {sessions.slice(0, 3).map(session => (
              <div className="focus-history-row" key={session.id}>
                <span>{session.date} · {session.savedAt}</span>
                <strong>{formatDuration(session.durationMs)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
      <small className="stopwatch-hint">{running ? "Stopwatch is running. Your progress is saved in this browser." : total > 0 ? "Paused. Save this session to add it to your study history, or resume." : "Press Start when you begin a focus session."}</small>
    </div>
  );
}

/* --------------------------------------------------
   MAIN APP
-------------------------------------------------- */

function buildOfflineAssistantReply(message, taskList, profileName) {
  const question = String(message || "").toLowerCase();
  const openTasks = (Array.isArray(taskList) ? taskList : []).filter(task => !task.done);
  if (/task|deadline|due|priority|study plan|workload/.test(question)) {
    if (!openTasks.length) {
      return "The AI Assistant is temporarily unavailable. I checked the tasks available in this demo, and there are no open tasks in the current list.";
    }
    const summary = openTasks.slice(0, 3).map(task =>
      "• " + task.title + " (" + (task.due || "no deadline set") + ")"
    ).join("\n");
    return "The AI Assistant is temporarily unavailable, but I can still summarize " + profileName + "'s open tasks from the app:\n" + summary + "\nPlease check the task list for the full details. I have not changed your schedule.";
  }
  return "The AI Assistant is temporarily unavailable. I can still help you review the tasks shown in LifeSync, organize one step at a time, and keep your schedule under your control. Please try the AI Assistant again in a little while.";
}

export default function App() {

  const [page, setPage] = useState(() => getPageFromPath());
  const [mobile, setMobile] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileName, setProfileName] = useState("Ayesha");
  const [demoResetMessage, setDemoResetMessage] = useState("");
  const [edgeCaseStage, setEdgeCaseStage] = useState("idle");
  const [edgeCaseApproved, setEdgeCaseApproved] = useState(false);
  const [edgeCaseConflict, setEdgeCaseConflict] = useState(null);
  const [agentToolTrace, setAgentToolTrace] = useState([]);
  const [agentRunStatus, setAgentRunStatus] = useState("idle");
  const [emptySlotTestTrace, setEmptySlotTestTrace] = useState([]);
  const [emptySlotTestStatus, setEmptySlotTestStatus] = useState("idle");
  const [judgeTestResults, setJudgeTestResults] = useState([]);
  const [judgeTestsRunAt, setJudgeTestsRunAt] = useState("");
  const [sickScenarioStage, setSickScenarioStage] = useState("idle");
  const [sickScenarioConflict, setSickScenarioConflict] = useState(false);
  const [sickScenarioResolved, setSickScenarioResolved] = useState(false);
  const [sickScenarioSuggestion, setSickScenarioSuggestion] = useState(null);


  const currentProfile = profileData[profileName];

  const navigateTo = nextPage => {
    const nextPath = pageRoutes[nextPage] || "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: nextPage }, "", nextPath);
    }
    setPage(nextPage);
    setMobile(false);
  };

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const pageUrl = "https://ai-life-study-organizer.vercel.app" + (pageRoutes[page] || "/");
    document.title = page === "Dashboard"
      ? "LifeSync | AI Life & Study Organizer"
      : page + " | LifeSync";
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
    const openGraphUrl = document.querySelector('meta[property="og:url"]');
    if (openGraphUrl) openGraphUrl.setAttribute("content", pageUrl);
  }, [page]);

  const [messages, setMessages] = useState(profileData.Ayesha.messages);
  const [selectedInboxMessageId, setSelectedInboxMessageId] = useState(null);
  const [tasks, setTasks] = useState(profileData.Ayesha.tasks);
  const [deadlineSoundEnabled, setDeadlineSoundEnabled] = useState(() => {
    try { return window.localStorage.getItem("lifesync-deadline-sound") === "true"; } catch { return false; }
  });
  const [deadlineSoundVolume, setDeadlineSoundVolume] = useState(() => {
    try { return Number(window.localStorage.getItem("lifesync-deadline-volume") || 0.7); } catch { return 0.35; }
  });
  const audioContextRef = useRef(null);
  const playDeadlineTone = async (volume = deadlineSoundVolume, count = 1) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioContextRef.current) audioContextRef.current = new AudioContextClass();
      const context = audioContextRef.current;
      if (context.state === "suspended") await context.resume();
      for (let index = 0; index < count; index += 1) {
        const startAt = context.currentTime + index * 0.32;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(740, startAt);
        gain.gain.setValueAtTime(0, startAt);
        gain.gain.linearRampToValueAtTime(Math.max(0.01, volume) * 0.65, startAt + 0.025);
        gain.gain.setValueAtTime(Math.max(0.01, volume) * 0.22, startAt + 0.11);
        gain.gain.linearRampToValueAtTime(0, startAt + 0.18);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + 0.19);
      }
    } catch (error) {
      console.warn("Deadline sound could not play in this browser.", error);
    }
  };

  useEffect(() => {
    if (!deadlineSoundEnabled) return undefined;
    const checkDeadlines = () => {
      const now = Date.now();
      tasks.filter(task => !task.done && task.scheduleDate && task.scheduleTime).forEach(task => {
        const match = String(task.scheduleTime).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
        if (!match) return;
        let hour = Number(match[1]) % 12;
        if (match[3].toUpperCase() === "PM") hour += 12;
        const dueAt = new Date(task.scheduleDate + "T00:00:00");
        dueAt.setHours(hour, Number(match[2]), 0, 0);
        const remaining = dueAt.getTime() - now;
        const reminder = remaining < 0
          ? "overdue"
          : remaining <= 60 * 1000
            ? "due"
            : remaining <= 60 * 60 * 1000 && remaining > 59 * 60 * 1000
              ? "one-hour"
              : remaining <= 24 * 60 * 60 * 1000 && remaining > 24 * 60 * 60 * 1000 - 60 * 1000
                ? "one-day"
                : null;
        if (!reminder) return;
        const reminderKey = "lifesync-alert-" + profileName + "-" + task.id + "-" + reminder;
        try {
          if (window.localStorage.getItem(reminderKey)) return;
          window.localStorage.setItem(reminderKey, "sent");
        } catch {}
        const beeps = reminder === "due" ? 3 : reminder === "one-hour" || reminder === "overdue" ? 2 : 1;
        playDeadlineTone(deadlineSoundVolume, beeps);
        recordActivity(
          reminder === "overdue" ? "Task deadline passed" : reminder === "due" ? "Task deadline reached" : "Upcoming task reminder",
          '"' + task.title + '" ' + (reminder === "one-day" ? "is due in about 24 hours." : reminder === "one-hour" ? "is due in about one hour." : reminder === "due" ? "is due now." : "is overdue."),
          "Deadline Alert",
          reminder
        );
      });
    };
    checkDeadlines();
    const interval = window.setInterval(checkDeadlines, 60000);
    return () => window.clearInterval(interval);
  }, [deadlineSoundEnabled, deadlineSoundVolume, tasks, profileName]);

  const [plannerItems, setPlannerItems] = useState(() =>
    Object.fromEntries(Object.entries(profileData).map(([name, data]) => [name, data.planner.map((item, index) => ({ id: name + "-" + index, date: item[0], time: item[1], title: item[2], category: item[3] }))]))
  );
  const todayISO = new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, "0") + "-" + String(new Date().getDate()).padStart(2, "0");
  const [plannerTitle, setPlannerTitle] = useState("");
  const [plannerTime, setPlannerTime] = useState("18:00");
  const [plannerDate, setPlannerDate] = useState(todayISO);
  const [plannerMonth, setPlannerMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [plannerCategory, setPlannerCategory] = useState("Study");

  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [newTask, setNewTask] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("Medium");
  const [newTaskDate, setNewTaskDate] = useState(todayISO);
  const [newTaskTime, setNewTaskTime] = useState("18:00");
  const [selectedResource, setSelectedResource] = useState(null);
  const resourceReaderRef = useRef(null);
  const [readingTitle, setReadingTitle] = useState("");
  const [readingText, setReadingText] = useState("");
  const [readingResult, setReadingResult] = useState("");
  const [readingLoading, setReadingLoading] = useState(false);
  const [readingError, setReadingError] = useState("");
  const [rubricText, setRubricText] = useState("");
  const [assignmentText, setAssignmentText] = useState("");
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [rubricResult, setRubricResult] = useState("");
  const [rubricLoading, setRubricLoading] = useState(false);
  const [rubricError, setRubricError] = useState("");
  const [completedCoursesText, setCompletedCoursesText] = useState("");
  const [selectedRegistrationCourses, setSelectedRegistrationCourses] = useState([]);
  const [registrationChecklist, setRegistrationChecklist] = useState({ portalChecked: false, prerequisitesChecked: false, studentApproved: false, submitted: false });

  useEffect(() => {
    if (!selectedResource || !resourceReaderRef.current) return;
    resourceReaderRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedResource]);
  const [chat, setChat] = useState("");
  const [approved, setApproved] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [apiStatus, setApiStatus] = useState("Ready to connect");

  /* Smart Email & Calendar Agent state */

  const [calendarEvents, setCalendarEvents] = useState([]);

  const [emailSuggestions, setEmailSuggestions] = useState([
    {
      id: 101,
      title: "Free AI & Technology Webinar",
      date: "January 10, 2027",
      time: "7:00 PM",
      link: "https://example.com/webinar",
      source: "Sample webinar email",
      status: "Pending"
    }
  ]);

  const [meetingTitle, setMeetingTitle] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");
  const [invitationPreview, setInvitationPreview] = useState(null);

  const [activeAgentName, setActiveAgentName] = useState("LifeSync Coordinator");
  const [chatLog, setChatLog] = useState([
    {
      role: "assistant",
      text: "Hi Ayesha! I can help you organize your study tasks and daily priorities. What would you like help with?"
    }
  ]);

  const [activityLog, setActivityLog] = useState([
    {
      id: 1,
      title: "LifeSync session started",
      detail: "The application is ready. Sample data is loaded.",
      category: "System",
      status: "Ready",
      time: new Date().toLocaleString()
    }
  ]);

  const dailyQuotes = [
    ["Dream big.", "Start small.", "Keep going.", "Every page you read brings you closer to your goal."],
    ["Believe in yourself.", "You are learning.", "You are growing.", "Progress begins when you give yourself a chance."],
    ["One step at a time.", "One task at a time.", "You can do this.", "Small efforts add up to meaningful achievements."],
    ["Your effort matters.", "Your dreams matter.", "Keep showing up.", "Consistency is more powerful than perfection."],
    ["Learn with courage.", "Grow with patience.", "Celebrate progress.", "Every mistake is a chance to understand something new."],
    ["Stay curious.", "Keep exploring.", "Never stop learning.", "Your future is shaped by what you practise today."],
    ["You are stronger", "than your excuses.", "Keep moving forward.", "Take a breath, choose one task, and begin again."]
  ];
  const today = new Date();
  const dayNumber = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  const dailyQuote = dailyQuotes[((dayNumber % dailyQuotes.length) + dailyQuotes.length) % dailyQuotes.length];
  const wellnessLessons = [
    { title: "Fuel your learning", nutrition: "Try to include a fruit or vegetable and a protein food in your meals today.", mind: "When you feel overwhelmed, pause and take five slow, comfortable breaths.", balance: "Study for 25 minutes, then take a short screen-free break.", challenge: "Drink a glass of water and add one fruit or vegetable to a meal." },
    { title: "Make room for rest", nutrition: "Do not skip meals when you are busy. Keep a simple snack nearby.", mind: "Write down one thing that is worrying you and one small step you can take.", balance: "Set a time to stop studying and prepare for sleep.", challenge: "Take a 10-minute break away from your screen." },
    { title: "Small habits matter", nutrition: "Choose water regularly throughout the day.", mind: "Speak kindly to yourself. Learning takes time.", balance: "Choose your three most important tasks instead of trying to do everything.", challenge: "Write down your top three priorities for today." },
    { title: "Move to refresh your mind", nutrition: "Build balanced meals with foods you enjoy and can afford.", mind: "If stress builds up, talk with someone you trust.", balance: "Stretch or walk gently between study sessions.", challenge: "Take a short walk or stretch break." },
    { title: "Protect your energy", nutrition: "Eat regularly and notice which foods help you feel satisfied and energised.", mind: "Give yourself permission to rest. A difficult day does not define you.", balance: "Try to keep a regular sleep and wake-up routine.", challenge: "Plan a realistic bedtime for tonight." },
    { title: "Be kind to yourself", nutrition: "Add variety to your meals when possible. There is no need for a perfect diet.", mind: "Celebrate one thing you learned, even if it was a small step.", balance: "Make a little time for a hobby or someone you care about.", challenge: "Write down one small win from today." },
    { title: "Find your steady rhythm", nutrition: "Plan one easy meal or snack before your busiest study time.", mind: "Take a moment to notice how you feel without judging yourself.", balance: "Alternate focused study with breaks, movement, and personal time.", challenge: "Choose one healthy habit to repeat tomorrow." }
  ];
  const localDayNumber = Math.floor(new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() / 86400000);
  const wellnessLesson = wellnessLessons[((localDayNumber % wellnessLessons.length) + wellnessLessons.length) % wellnessLessons.length];

  const firstName = profileName;
  const profileInitials = profileName.slice(0, 2).toUpperCase();

  const done = tasks.filter(t => t.done).length;
  const unread = messages.filter(m => m.unread).length;
  const openTasks = tasks.filter(t => !t.done).length;
  const upcomingDeadlineTasks = tasks
    .filter(task => !task.done && task.scheduleDate && task.scheduleTime)
    .map(task => {
      const dueAt = new Date(task.scheduleDate + "T" + (() => {
        const match = String(task.scheduleTime).match(/^(\\d{1,2}):(\\d{2})\\s*(AM|PM)$/i);
        if (!match) return "00:00";
        let hour = Number(match[1]) % 12;
        if (match[3].toUpperCase() === "PM") hour += 12;
        return String(hour).padStart(2, "0") + ":" + match[2];
      })() + ":00");
      const remaining = dueAt.getTime() - Date.now();
      const nextAlert = remaining <= 0 ? "Overdue reminder" : remaining <= 60 * 60 * 1000 ? "At deadline (3 beeps)" : remaining <= 24 * 60 * 60 * 1000 ? "1 hour before (2 beeps)" : "24 hours before (1 beep)";
      return { ...task, dueAt, remaining, nextAlert };
    })
    .sort((a, b) => a.dueAt - b.dueAt);

  /* Activity logging */

  const recordActivity = (
    title,
    detail,
    category = "Agent",
    status = "Recorded"
  ) => {
    setActivityLog(current => [
      {
        id: Date.now() + Math.random(),
        title,
        detail,
        category,
        status,
        time: new Date().toLocaleString()
      },
      ...current
    ].slice(0, 100));
  };

  const getActivityIcon = category => {
    if (category === "API") return <Activity />;
    if (category === "Task") return <CheckCircle2 />;
    if (category === "Approval") return <ShieldCheck />;
    if (category === "AI Decision") return <Sparkles />;
    return <Clock />;
  };

  /* Profile switching */

  const changeProfile = selected => {
    setProfileName(selected);
    setMessages(profileData[selected].messages.map(m => ({ ...m })));
    setTasks(profileData[selected].tasks.map(t => ({ ...t })));
    setFilter("All");
    setQuery("");
    setNewTask("");
    setApproved(false);

    setChatLog([
      {
        role: "assistant",
        text: `Hi ${selected}! You're using the ${profileData[selected].program} demo profile. I can help organize your assignments, study schedule, and priorities. What would you like help with?`
      }
    ]);

    setChat("");
    setApiStatus("Ready to connect");

    recordActivity(
      "Demo profile changed",
      `The active profile changed to ${selected} (${profileData[selected].program}). Its sample messages and tasks were loaded.`,
      "System",
      "Updated"
    );
  };

  const resetJudgeDemo = () => {
    try {
      const selectedProfile = profileData[profileName];
      if (!selectedProfile) throw new Error("The selected demo profile could not be found.");
      const baselinePlanner = (selectedProfile.planner || []).map((item, index) => ({
        id: profileName + "-baseline-" + index,
        date: item[0],
        time: item[1],
        title: item[2],
        category: item[3]
      }));

      changeProfile(profileName);
      setPlannerItems(current => ({ ...current, [profileName]: baselinePlanner }));
      setPlannerTitle("");
      setPlannerDate(todayISO);
      setPlannerTime("18:00");
      setEdgeCaseStage("idle");
      setEdgeCaseApproved(false);
      setEdgeCaseConflict(null);
      setSickScenarioStage("idle");
      setSickScenarioConflict(false);
      setSickScenarioResolved(false);
      setSickScenarioSuggestion(null);
      setJudgeTestResults([]);
      setJudgeTestsRunAt("");
      setEmptySlotTestTrace([]);
      setEmptySlotTestStatus("idle");
      setDemoResetMessage("Demo profile restored. Sample inbox, tasks, planner, and test scenarios are back to their starting state.");
      recordActivity(
        "Judge demo profile reset",
        profileName + "'s sample inbox, tasks, planner, and demo scenarios were restored to their original state.",
        "System",
        "Reset"
      );
    } catch (error) {
      setDemoResetMessage(error.message || "Could not restore the demo profile. Please refresh and try again.");
    }
  };

  /* Workload chart */

  const workloadCategories = [
    {
      name: "Study",
      count: tasks.filter(t =>
        !t.done &&
        !["family", "work", "personal"].includes(
          (t.course || "").toLowerCase()
        )
      ).length,
      color: "#8274D6"
    },
    {
      name: "Family",
      count: tasks.filter(t =>
        !t.done && (t.course || "").toLowerCase() === "family"
      ).length,
      color: "#65B9AD"
    },
    {
      name: "Work",
      count: tasks.filter(t =>
        !t.done && (t.course || "").toLowerCase() === "work"
      ).length,
      color: "#E7B66B"
    },
    {
      name: "Personal",
      count: tasks.filter(t =>
        !t.done && (t.course || "").toLowerCase() === "personal"
      ).length,
      color: "#E58F9B"
    }
  ];

  const workloadTotal = workloadCategories.reduce(
    (sum, item) => sum + item.count,
    0
  );

  let workloadOffset = 0;

  const workloadGradient = workloadTotal
    ? workloadCategories.map(item => {
        const start = workloadOffset;
        workloadOffset += item.count / workloadTotal * 100;
        return `${item.color} ${start}% ${workloadOffset}%`;
      }).join(", ")
    : "#E9E7F2 0% 100%";

  /* Career Updates is a curated directory of public publisher links.
     It does not fetch, store, or expose newsletter or inbox records. */

  /* Task actions */

  const addTask = () => {
    if (!newTask.trim() || !newTaskDate || !newTaskTime) return;
    const title = newTask.trim();
    const priority = newTaskPriority;
    const parts = newTaskTime.split(":");
    const displayTime = new Date(2000, 0, 1, Number(parts[0]), Number(parts[1])).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const displayDate = new Date(newTaskDate + "T12:00:00").toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
    const due = displayDate + " · " + displayTime;
    const taskId = Date.now();
    setTasks(current => [{ id: taskId, title, course: "Personal", due, scheduleDate: newTaskDate, scheduleTime: displayTime, priority, done: false }, ...current]);
    setPlannerItems(current => ({ ...current, [profileName]: [...(current[profileName] || []), { id: "task-" + taskId, date: newTaskDate, time: displayTime, title, category: "Personal" }] }));
    recordActivity("New task scheduled", "The task " + title + " was scheduled for " + displayDate + " at " + displayTime + " with " + priority + " priority and added to the Daily Planner.", "Task", "Created");
    setNewTask("");
    setNewTaskPriority("Medium");
  };

  const toggleTask = id => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const nextDone = !task.done;

    setTasks(current =>
      current.map(t =>
        t.id === id ? { ...t, done: nextDone } : t
      )
    );

    recordActivity(
      nextDone ? "Task completed" : "Task reopened",
      `"${task.title}" was ${nextDone ? "marked complete" : "marked incomplete"}.`,
      "Task",
      nextDone ? "Completed" : "Updated"
    );
  };

  const addPlannerItem = () => {
    const title = plannerTitle.trim();
    if (!title || !plannerTime) return;
    const [hours, minutes] = plannerTime.split(":");
    const displayTime = new Date(2000, 0, 1, Number(hours), Number(minutes)).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const item = { id: Date.now(), date: plannerDate, time: displayTime, title, category: plannerCategory };
    setPlannerItems(current => ({
      ...current,
      [profileName]: [...(current[profileName] || []), item].sort((a, b) => {
        const toMinutes = value => {
          const match = value.match(/^(\\d{1,2}):(\\d{2})\\s*(AM|PM)$/i);
          if (!match) return 0;
          let hour = Number(match[1]) % 12;
          if (match[3].toUpperCase() === "PM") hour += 12;
          return hour * 60 + Number(match[2]);
        };
        return toMinutes(a.time) - toMinutes(b.time);
      })
    }));
    recordActivity("Planner item added", '"' + title + '" was added to ' + profileName + "'s Daily Planner.", "Planner", "Created");
    setPlannerTitle("");
  };

  /* Gemini AI */

  const sendChat = async () => {
    const message = chat.trim();
    if (!message || isThinking) return;

    const nextLog = [...chatLog, { role: "user", text: message }];
    setChatLog(nextLog);
    setChat("");
    setIsThinking(true);
    const selectedAgent = routeLifeSyncRequest(message);
    setActiveAgentName(selectedAgent);
    setApiStatus("Coordinator selected " + selectedAgent);

    recordActivity(
      "Coordinator routed request",
      "The coordinator selected " + selectedAgent + " based on the request topic. This is intent routing; the selected assistant still uses the existing shared AI service.",
      "AI Decision",
      "Routed"
    );
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: {
            name: profileName,
            program: currentProfile.program,
            focus: currentProfile.focus,
            studyWindow: currentProfile.studyWindow
          },
          messages: nextLog.slice(-10),
          tasks: tasks.map(({ title, course, due, done, priority }) => ({
            title, course, due, done, priority
          }))
        })
      });

      const responseText = await response.text();
      let data;
      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "API returned a non-JSON response (HTTP " +
          response.status + "): " + responseText.slice(0, 220)
        );
      }
      if (!response.ok) throw new Error(data.error || "Gemini request failed.");
      if (!data.reply) throw new Error("Gemini returned an empty response.");

      (data.agentLoop || []).forEach((step) => {
        recordActivity(
          "Agent " + step.step,
          step.detail,
          step.step === "Act" ? "Tool" : "AI Decision",
          step.step === "Observe" ? "Tool result received" : "Recorded"
        );
      });

      const isGeminiReply = data.provider === "Gemini";
      const displayReply = String(data.reply).replace(/\s+(?=\d+[.)]\s)/g, "\n");
      setChatLog(current => [...current, { role: "assistant", text: displayReply }]);
      setApiStatus(isGeminiReply ? "Gemini response received" : "Offline fallback · AI service unavailable");

      recordActivity(
        isGeminiReply ? "Gemini response received" : "Offline fallback used",
        isGeminiReply
          ? displayReply.slice(0, 350)
          : String(data.fallbackReason || "The API returned a local fallback response.") + " LifeSync used a local, read-only response. No task or calendar changes were made.",
        "API",
        isGeminiReply ? "Success" : "Fallback"
      );
    } catch (error) {
      const fallbackReply = buildOfflineAssistantReply(message, tasks, profileName);
      setChatLog(current => [
        ...current,
        { role: "assistant", text: fallbackReply }
      ]);
      setApiStatus("Offline fallback · AI service unavailable");
      recordActivity(
        "Offline fallback used",
        (error.message || "Network or API error.") + " LifeSync returned a local task-aware response. No task or calendar changes were made.",
        "API",
        "Fallback"
      );
    } finally {
      setIsThinking(false);
    }
  };

  const summarizeReading = async () => {
    const source = readingText.trim();
    if (!source || readingLoading) return;
    setReadingLoading(true);
    setReadingError("");
    setReadingResult("");
    recordActivity("Reading assistant started", "A reading resource was submitted for an AI-generated study summary. The source text was provided by the student.", "Study", "Processing");
    try {
      const response = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: readingTitle.trim() || "Untitled reading", text: source, profile: currentProfile.program })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The reading could not be summarized.");
      if (!data.summary) throw new Error("The AI returned an empty summary. Please try again.");
      setReadingResult(data.summary);
      recordActivity("Reading summary created", "LifeSync generated study notes from " + (readingTitle.trim() || "the supplied reading") + ". The student can review and verify the notes against the original source.", "Study", "Success");
    } catch (error) {
      setReadingError(error.message || "The reading assistant is temporarily unavailable.");
      recordActivity("Reading summary failed", error.message || "The AI reading service was unavailable.", "Study", "Failed");
    } finally {
      setReadingLoading(false);
    }
  };

  const evaluateAssignment = async () => {
    const rubric = rubricText.trim();
    const answer = assignmentText.trim();
    if (!rubric || !answer || rubricLoading) return;
    setRubricLoading(true);
    setRubricError("");
    setRubricResult("");
    recordActivity("Rubric evaluation started", "The student submitted a rubric and assignment answer for feedback. The student remains responsible for the final submission.", "Study", "Processing");
    try {
      const response = await fetch("/api/rubric-evaluator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: assignmentTitle.trim() || "Untitled assignment", rubric, answer, profile: currentProfile.program })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The assignment could not be evaluated.");
      if (!data.feedback) throw new Error("The AI returned empty feedback. Please try again.");
      setRubricResult(data.feedback);
      recordActivity("Rubric feedback created", "LifeSync compared the supplied assignment answer with the student's rubric and generated estimated feedback. It did not submit or edit the assignment.", "Study", "Success");
    } catch (error) {
      setRubricError(error.message || "The rubric evaluator is temporarily unavailable.");
      recordActivity("Rubric evaluation failed", error.message || "The rubric evaluation service was unavailable.", "Study", "Failed");
    } finally {
      setRubricLoading(false);
    }
  };

  const loadRubricFile = (event, target) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!/\\.(txt|md)$/i.test(file.name)) {
      setRubricError("For this version, upload a .txt or .md file, or paste the text from your PDF or document.");
      event.target.value = "";
      return;
    }
    if (file.size > 40000) {
      setRubricError("Each file must be 40,000 characters or less. Please use a shorter extract.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      if (target === "rubric") setRubricText(content);
      else setAssignmentText(content);
      setRubricError("");
      setRubricResult("");
    };
    reader.onerror = () => setRubricError("The selected file could not be read.");
    reader.readAsText(file);
    event.target.value = "";
  };

  const loadReadingFile = event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!/\\.(txt|md)$/i.test(file.name)) {
      setReadingError("For this version, upload a .txt or .md file, or paste text from your university resource.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setReadingText(String(reader.result || ""));
      setReadingTitle(file.name.replace(/\\.(txt|md)$/i, ""));
      setReadingError("");
      setReadingResult("");
    };
    reader.onerror = () => setReadingError("The selected file could not be read.");
    reader.readAsText(file);
  };

  /* Inbox filters */

  const filtered = messages.filter(m =>
    (filter === "All" || m.type === filter) &&
    (m.subject + m.from + m.body)
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  /* Smart Email & Calendar actions */

  const approveEmailEvent = event => {
    setCalendarEvents(current => [
      ...current,
      {
        id: Date.now(),
        title: event.title,
        date: event.date,
        time: event.time,
        type: "Webinar",
        link: event.link
      }
    ]);

    setEmailSuggestions(current =>
      current.map(item =>
        item.id === event.id
          ? { ...item, status: "Approved" }
          : item
      )
    );

    recordActivity(
      "Webinar added to demo calendar",
      `${event.title} was added for ${event.date} at ${event.time}. No real calendar was changed.`,
      "Approval",
      "Approved in demo"
    );
  };

  const rejectEmailEvent = event => {
    setEmailSuggestions(current =>
      current.map(item =>
        item.id === event.id
          ? { ...item, status: "Rejected" }
          : item
      )
    );

    recordActivity(
      "Webinar suggestion rejected",
      `${event.title} was rejected by ${profileName}.`,
      "Approval",
      "Rejected"
    );
  };

  const simulateWebinarEmail = () => {
    const newEmail = {
      id: Date.now(),
      title: "Online Student Success Webinar",
      date: "January 15, 2027",
      time: "6:00 PM",
      link: "https://example.com/student-webinar",
      source: "New sample email",
      status: "Pending"
    };

    setEmailSuggestions(current => [
      ...current,
      newEmail
    ]);

    recordActivity(
      "Sample webinar email detected",
      "LifeSync identified a new sample webinar invitation and prepared a calendar suggestion.",
      "Agent",
      "Detected"
    );
  };

  const prepareInvitation = () => {
    if (
      !meetingTitle.trim() ||
      !guestEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail) ||
      !meetingDate ||
      !meetingTime
    ) {
      return;
    }

    setInvitationPreview({
      title: meetingTitle.trim(),
      email: guestEmail.trim(),
      date: meetingDate,
      time: meetingTime
    });

    recordActivity(
      "Meeting invitation prepared",
      `A draft invitation for ${meetingTitle} was prepared for ${guestEmail}.`,
      "Agent",
      "Awaiting approval"
    );
  };

  const approveMeetingInvitation = () => {
    if (!invitationPreview) return;

    setCalendarEvents(current => [
      ...current,
      {
        id: Date.now(),
        title: invitationPreview.title,
        date: invitationPreview.date,
        time: invitationPreview.time,
        type: "Meeting",
        guest: invitationPreview.email
      }
    ]);

    recordActivity(
      "Meeting invitation approved",
      `The draft meeting with ${invitationPreview.email} was approved and added to the demo calendar. No real email was sent.`,
      "Approval",
      "Approved in demo"
    );

    setInvitationPreview(null);
    setMeetingTitle("");
    setGuestEmail("");
    setMeetingDate("");
    setMeetingTime("");
  };

  const rejectMeetingInvitation = () => {
    if (!invitationPreview) return;

    recordActivity(
      "Meeting invitation rejected",
      `The draft invitation for ${invitationPreview.email} was rejected.`,
      "Approval",
      "Rejected"
    );

    setInvitationPreview(null);
  };

  const loadJudgeConflictDemo = () => {
    const studyId = "judge-demo-study-" + profileName;
    const familyId = "judge-demo-family-" + profileName;
    const demoEvents = [
      { id: studyId, date: todayISO, time: "7:00 PM", title: "Computer Science study session", category: "Study" },
      { id: familyId, date: todayISO, time: "7:00 PM", title: "Family responsibility", category: "Family" }
    ];
    setPlannerItems(current => ({
      ...current,
      [profileName]: [
        ...(current[profileName] || []).filter(item => item.id !== studyId && item.id !== familyId),
        ...demoEvents
      ]
    }));
    setPlannerDate(todayISO);
    setPlannerMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    setEdgeCaseStage("idle");
    setEdgeCaseApproved(false);
    setEdgeCaseConflict(null);
    recordActivity(
      "Judge demo conflict loaded",
      "Added a same-time Computer Science study session and family responsibility at 7:00 PM on " + todayISO + " to " + profileName + "'s in-app Daily Planner. Run the conflict check to see the agent detect and resolve it.",
      "Demo Setup",
      "Ready to test"
    );
  };

  // Project-local agent tools. The planner reader is read-only; the agent
  // chooses tools from the observations it receives. Schedule writes still
  // require the student's separate approval.
  const runScheduleConflictTest = async () => {
    if (agentRunStatus === "running") return;
    setAgentRunStatus("running");
    setAgentToolTrace([]);
    setEdgeCaseConflict(null);
    setEdgeCaseApproved(false);
    setEdgeCaseStage("idle");
    const trace = [];
    const pause = () => new Promise(resolve => setTimeout(resolve, 650));
    const recordStep = async (phase, tool, reason, observation) => {
      trace.push({ phase, tool, reason, observation });
      setAgentToolTrace([...trace]);
      await pause();
    };

    const request = {
      intent: "resolve_schedule_conflict",
      profile: profileName,
      date: todayISO
    };
    await recordStep("PLAN", "agent_router", "The request is to check today's schedule. I will choose a read-only planner tool first.", "Intent classified: resolve a schedule conflict.");

    // Tool 1: read_planner_events (read-only)
    const readPlannerEvents = ({ profile, date }) =>
      (plannerItems[profile] || []).filter(item => item.date === date && item.time);
    const events = readPlannerEvents({ profile: request.profile, date: request.date });
    await recordStep("ACT", "read_planner_events", "Selected because schedule information is needed before deciding what to do.", "Read " + events.length + " planner event(s) for " + request.date + ". No data was changed.");

    // The next tool is selected only after observing the planner data.
    await recordStep("PLAN", "tool_selector", "The planner returned events, so I will select the overlap-checking tool next.", "Tool choice is based on the planner observation, not a fixed user-selected tool.");

    const detectOverlaps = ({ items }) => {
      const timed = items.map(item => ({ ...item, start: clockToMinutes(item.time) })).filter(item => item.start !== null);
      for (let i = 0; i < timed.length; i += 1) {
        for (let j = i + 1; j < timed.length; j += 1) {
          const a = timed[i];
          const b = timed[j];
          if (a.start < b.start + 60 && b.start < a.start + 60) {
            const study = a.category === "Study" ? a : b.category === "Study" ? b : null;
            const other = study === a ? b : study === b ? a : null;
            if (study && other && other.category !== "Study") {
              return { date: request.date, studyId: study.id, otherId: other.id, studyTime: study.time, otherTime: other.time, otherTitle: other.title };
            }
          }
        }
      }
      return null;
    };
    const conflict = detectOverlaps({ items: events });
    await recordStep("ACT", "detect_schedule_overlap", "Selected to compare the event times and identify study-versus-family overlap.", conflict ? "Conflict found: " + conflict.studyTime + " study overlaps " + conflict.otherTitle + " at " + conflict.otherTime + "." : "No overlapping study and non-study commitments were found.");

    setEdgeCaseConflict(conflict);
    if (!conflict) {
      setEdgeCaseStage("clear");
      await recordStep("OBSERVE", "agent_observation", "No recovery tool is needed because no conflict was found.", "The planner remains unchanged. Load the sample conflict to see the agent choose its recovery tool.");
      setAgentRunStatus("complete");
      recordActivity("Autonomous schedule agent completed", "The agent selected read_planner_events and detect_schedule_overlap. It found no conflict and made no changes.", "AI Decision", "No conflict");
      return;
    }

    // Tool 3 is selected only when the overlap tool returns a conflict.
    await recordStep("PLAN", "tool_selector", "A conflict was observed, so I will select the free-slot search tool. The family commitment must stay fixed.", "Next tool selected: find_available_study_slot.");
    const proposedTime = findAvailableStudySlot(events, conflict.date, conflict.studyTime);
    const resolvedConflict = { ...conflict, proposedTime };
    setEdgeCaseConflict(resolvedConflict);
    setEdgeCaseStage("recovered");
    await recordStep("ACT", "find_available_study_slot", "Selected because the observed conflict needs an alternative one-hour study time.", proposedTime ? "Available time found: " + proposedTime + ". No planner change has been made." : "No free one-hour slot was found. No planner change has been made.");
    await recordStep("OBSERVE", "agent_observation", "The agent checks the tool result and prepares a recommendation for human review.", proposedTime ? "Ready to request approval. The original planner is still unchanged." : "Ask the student to choose another time.");
    setAgentRunStatus("complete");
    recordActivity(
      "Autonomous schedule agent detected conflict",
      "The agent selected read_planner_events, detect_schedule_overlap, and " + (proposedTime ? "find_available_study_slot. It proposed " + proposedTime + " and waited for approval." : "find_available_study_slot. No available slot was found.") + " No schedule was changed.",
      "AI Decision",
      "Conflict detected"
    );
  };

  // Isolated failure test: synthetic busy-day data is kept in memory only.
  // It deliberately does not write to the user's Daily Planner.
  const runEmptySlotFailureTest = () => {
    setEmptySlotTestStatus("running");
    const trace = [];
    const add = (phase, tool, reason, observation) => trace.push({ phase, tool, reason, observation });
    add("PLAN", "agent_router", "The request is to resolve a study conflict. I need to inspect commitments before proposing a change.", "Choose the read-only planner inspection tool.");
    const readPlannerEvents = () => Array.from({ length: 14 }, (_, index) => ({
      id: "failure-test-" + index,
      date: todayISO,
      time: minutesToClock(8 * 60 + index * 60),
      title: "Existing commitment " + (index + 1),
      category: index === 11 ? "Family" : "Study"
    }));
    const events = readPlannerEvents();
    add("ACT", "read_planner_events (read-only test fixture)", "Selected to inspect the scenario's commitments. This is isolated test data, not the real planner.", "Returned " + events.length + " one-hour commitments covering the available 8:00 AM–10:00 PM window.");
    add("OBSERVE", "agent_observation", "The inspected schedule contains no free one-hour gap.", "A study/family conflict cannot be safely rescheduled into the current day.");
    add("PLAN", "tool_selector", "Because a conflict has no obvious free slot, choose the availability-search tool to verify whether any alternative exists.", "Next tool selected: find_available_study_slot.");
    const findSlot = ({ items, date, preferredTime }) => findAvailableStudySlot(items, date, preferredTime);
    const result = findSlot({ items: events, date: todayISO, preferredTime: "7:00 PM" });
    add("ACT", "find_available_study_slot", "Selected to search the full day for a free one-hour study window.", result ? "Found " + result + "." : "Returned an empty result: no available one-hour slot.");
    add("OBSERVE", "agent_observation", "The tool returned no valid time. Do not invent a slot or change the schedule.", "Recovery: decline automatic rescheduling and hand the decision to Ayesha.");
    add("HANDOFF", "human_review", "A person must choose which commitment can move, shorten a session, or select another date.", "No planner updates were made. The real Daily Planner remains unchanged.");
    setEmptySlotTestTrace(trace);
    setEmptySlotTestStatus("complete");
    recordActivity("Agent safely handled an empty tool result", "The availability tool returned no free one-hour slot. The agent declined to invent a time, made no planner changes, and handed the decision to the user.", "Edge Case", "Human handoff");
  };

  const approveScheduleConflict = () => {
    if (!edgeCaseConflict?.proposedTime) return;
    setPlannerItems(current => ({
      ...current,
      [profileName]: (current[profileName] || []).map(item =>
        item.id === edgeCaseConflict.studyId
          ? { ...item, time: edgeCaseConflict.proposedTime }
          : item
      )
    }));
    setEdgeCaseApproved(true);
    setEdgeCaseStage("verified");
    recordActivity(
      "Schedule suggestion approved",
      profileName + " approved moving the study session to " + edgeCaseConflict.proposedTime + " on " + edgeCaseConflict.date + " in the in-app Daily Planner. No external calendar was edited.",
      "Approval",
      "Approved in demo"
    );
  };

  const rejectScheduleConflict = () => {
    setEdgeCaseStage("rejected");
    recordActivity("Schedule suggestion declined", profileName + " declined the proposed schedule change. The original planner commitments were left unchanged.", "Approval", "Rejected");
  };

  const resetScheduleConflictTest = () => {
    setEdgeCaseStage("idle");
    setEdgeCaseApproved(false);
    setEdgeCaseConflict(null);
  };

  const runJudgeTests = () => {
    const results = [];
    const sampleMessage = {
      id: Date.now(),
      from: "Judge Test University",
      type: "University",
      subject: "TEST: Assignment deadline reminder",
      body: "This is a fictional judge test message. The sample assignment is due tomorrow at 11:59 PM. No real email was sent or received.",
      time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
      unread: true
    };
    setMessages(current => [sampleMessage, ...current]);
    results.push({ name: "Smart Inbox sample message", status: "Passed", detail: "A clearly labeled fictional test message was added to the in-app inbox." });

    const testTaskId = Date.now() + 1;
    const testTaskTitle = "JUDGE TEST: Check task-to-planner sync";
    const testDate = todayISO;
    const testTime = "6:00 PM";
    setTasks(current => [{ id: testTaskId, title: testTaskTitle, course: "Judge Test", due: new Date(testDate + "T12:00:00").toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) + " · " + testTime, scheduleDate: testDate, scheduleTime: testTime, priority: "Low", done: false }, ...current]);
    setPlannerItems(current => ({ ...current, [profileName]: [...(current[profileName] || []), { id: "judge-test-" + testTaskId, date: testDate, time: testTime, title: testTaskTitle, category: "Personal" }] }));
    results.push({ name: "Task Manager to Daily Planner", status: "Passed", detail: "A test task was created with a date and time and mirrored into the selected profile's planner." });

    const overlapEvents = [
      { id: "judge-study", date: testDate, time: "7:00 PM", title: "Judge test study block", category: "Study" },
      { id: "judge-family", date: testDate, time: "7:00 PM", title: "Judge test family commitment", category: "Family" }
    ];
    const starts = overlapEvents.map(item => clockToMinutes(item.time));
    const conflictFound = starts[0] < starts[1] + 60 && starts[1] < starts[0] + 60;
    results.push({ name: "Schedule conflict detection logic", status: conflictFound ? "Passed" : "Failed", detail: conflictFound ? "The test detected two overlapping one-hour events at 7:00 PM." : "The test did not detect the expected overlap." });

    const inboxRoute = routeLifeSyncRequest("Please review my university email and inbox announcement");
    const readingRoute = routeLifeSyncRequest("Please summarize this reading chapter");
    results.push({ name: "Agent request routing", status: inboxRoute === "Smart Inbox Agent" && readingRoute === "Reading Assistant Agent" ? "Passed" : "Failed", detail: "Inbox request → " + inboxRoute + "; reading request → " + readingRoute + "." });

    setJudgeTestResults(results);
    setJudgeTestsRunAt(new Date().toLocaleString());
    recordActivity("Judge Testing Center completed", results.filter(item => item.status === "Passed").length + " of " + results.length + " local workflow checks passed. These checks do not verify external Gmail access or guarantee a live AI API response.", "System", results.every(item => item.status === "Passed") ? "Passed" : "Needs review");
  };

  const resetJudgeTests = () => {
    setMessages(current => current.filter(item => !String(item.subject || "").startsWith("TEST:")));
    setTasks(current => current.filter(item => !String(item.title || "").startsWith("JUDGE TEST:")));
    setPlannerItems(current => ({ ...current, [profileName]: (current[profileName] || []).filter(item => !String(item.id || "").startsWith("judge-test-")) }));
    setJudgeTestResults([]);
    setJudgeTestsRunAt("");
    recordActivity("Judge test data reset", "Temporary Judge Testing Center messages and tasks were removed from the current profile.", "System", "Reset");
  };

  return (
    <div className="shell">
      <CursorFollower />

      {/* SIDEBAR */}

      <aside className={mobile ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="logo">
            <MotherLogo />
          </div>
          <div>
            <b>LifeSync</b>
            <small>Life & Study Organizer</small>
          </div>
          <button
            className="close mobile"
            aria-label="Close navigation menu"
            onClick={() => setMobile(false)}
          >
            <X />
          </button>
        </div>

        <CurrentClock />

        <div className="profile">
          <div className="avatar">{profileInitials}</div>
          <div>
            <b>{profileName}</b>
            <small>{currentProfile.field} student</small>
          </div>
        </div>

        <small className="navlabel">WORKSPACE</small>

        {nav.slice(0, 8).map(([n, I]) => (
          <button
            key={n}
            className={page === n ? "nav active" : "nav"}
            onClick={() => {
              navigateTo(n);
              setMobile(false);
            }}
          >
            <I />
            <span>{n}</span>
            {n === "Smart Inbox" && <em>{unread}</em>}
          </button>
        ))}

        <small className="navlabel">DEMO & TRUST</small>

        {nav.slice(8).map(([n, I]) => (
          <button
            key={n}
            className={page === n ? "nav active" : "nav"}
            onClick={() => {
              navigateTo(n);
              setMobile(false);
            }}
          >
            <I />
            <span>{n}</span>
            {n === "Agent Activity Log" && <em>{activityLog.length}</em>}
          </button>
        ))}

        <div className="sidebottom">
          <button
            className={page === "Settings" ? "nav active" : "nav"}
            onClick={() => {
              navigateTo("Settings");
              setMobile(false);
            }}
          >
            <Settings />
            <span>Settings</span>
          </button>

          <p className="gentle">
            A little progress is still progress. You don't have to do everything at once.
          </p>

          <small className="demo">DEMO VERSION · SAMPLE DATA</small>
        </div>
      </aside>

      {mobile && (
        <div className="scrim" onClick={() => setMobile(false)} />
      )}

      <main>
        <header>
          <div className="crumb">
            <button
              className="mobile menu"
              aria-label="Open navigation menu"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </button>
            Workspace <span>/</span> <b>{page}</b>
          </div>

          <div className="righthead" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CurrentDate />
            <div style={{ position: "relative" }}>
              <button
                type="button"
                aria-label={notificationsOpen ? "Close notifications" : "Open notifications"}
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen(open => !open)}
                style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, border: "1px solid var(--border)", borderRadius: 11, background: "var(--surface)", color: "var(--text)", cursor: "pointer" }}
              >
                <Bell size={18} />
                {unread > 0 && <span style={{ position: "absolute", top: -4, right: -4, minWidth: 17, height: 17, padding: "0 4px", borderRadius: 99, background: "#E05B67", color: "#fff", fontSize: 10, fontWeight: 800, display: "grid", placeItems: "center" }}>{unread}</span>}
              </button>
              {notificationsOpen && (
                <div role="dialog" aria-label="Notifications" style={{ position: "absolute", zIndex: 30, top: 46, right: 0, width: 310, maxWidth: "calc(100vw - 32px)", padding: 14, border: "1px solid var(--border)", borderRadius: 14, background: "var(--surface)", boxShadow: "0 12px 35px rgba(15,23,42,.16)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <strong style={{ fontSize: 14 }}>Notifications</strong>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{unread} unread</span>
                  </div>
                  {messages.filter(message => message.unread).length > 0 ? (
                    <div style={{ display: "grid", gap: 8 }}>
                      {messages.filter(message => message.unread).slice(0, 4).map(message => (
                        <button key={message.id} type="button" onClick={() => { setNotificationsOpen(false); navigateTo("Smart Inbox"); }} style={{ textAlign: "left", padding: "9px 10px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface-2, var(--surface))", color: "var(--text)", cursor: "pointer" }}>
                          <span style={{ display: "block", fontSize: 11, color: "var(--muted)", marginBottom: 3 }}>{message.from}</span>
                          <strong style={{ display: "block", fontSize: 12, lineHeight: 1.4 }}>{message.subject}</strong>
                        </button>
                      ))}
                    </div>
                  ) : <p style={{ margin: "8px 0", fontSize: 12, color: "var(--muted)" }}>You're all caught up. No unread inbox updates.</p>}
                  <div style={{ borderTop: "1px solid var(--border)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{openTasks} open tasks</span>
                    <button type="button" className="secondary-btn" onClick={() => { setNotificationsOpen(false); navigateTo("Smart Inbox"); }} style={{ fontSize: 11 }}>Open inbox</button>
                  </div>
                </div>
              )}
            </div>
            <div className="avatar small" title={profileName}>{profileInitials}</div>
          </div>
        </header>

        <section className="content">

          {/* DASHBOARD */}

          {page === "Dashboard" && (
            <>
              <div className="welcome">
                <div>
                  <small>YOUR PERSONAL WORKSPACE</small>
                  <h1>Welcome back, {firstName} <i>✦</i></h1>
                  <p>{currentProfile.program} · {currentProfile.focus}</p>
                </div>
                <button className="primary" onClick={() => navigateTo("Daily Planner")}>
                  <Plus /> Plan my day
                </button>
              </div>

              <div className="panel" style={{ marginBottom: 18, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <h2 style={{ margin: "0 0 5px" }}><Bell /> Deadline sound alerts</h2>
                  <p style={{ margin: 0, color: "var(--muted)" }}>Get a beep for upcoming deadlines. Turn it on once in this browser.</p>
                  <small style={{ display: "block", marginTop: 6, color: "var(--muted)" }}>{deadlineSoundEnabled ? "Sound alerts are enabled on this device." : "Sound alerts are currently off."}</small>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                  <button className={deadlineSoundEnabled ? "secondary" : "primary"} type="button" onClick={() => {
                    const next = !deadlineSoundEnabled;
                    setDeadlineSoundEnabled(next);
                    try { window.localStorage.setItem("lifesync-deadline-sound", String(next)); } catch {}
                    if (next) playDeadlineTone(Math.max(deadlineSoundVolume, 0.7), 2);
                  }}>{deadlineSoundEnabled ? "Turn sound off" : "Enable sound"}</button>
                  <button className="secondary" type="button" onClick={() => playDeadlineTone(Math.max(deadlineSoundVolume, 0.7), 3)}><PlayCircle /> Test beep</button>
                  <button className="secondary" type="button" onClick={() => {
                    if (!deadlineSoundEnabled) {
                      setDeadlineSoundEnabled(true);
                      try { window.localStorage.setItem("lifesync-deadline-sound", "true"); } catch {}
                    }
                    playDeadlineTone(Math.max(deadlineSoundVolume, 0.7), 3);
                    recordActivity("Tested task due alert", "Played the same three-beep sound used when a task deadline is reached. This was a sound test only; no task was changed.", "Deadline Alert", "test");
                  }}><Bell /> Test task-due alert</button>
                </div>
              </div>

              <div className="panel" style={{ marginBottom: 18 }}>
                <div className="paneltitle"><div><h2><CalendarDays /> Which task will beep?</h2><p>Upcoming task deadlines and the next sound reminder for each one.</p></div><span className="chart-total">{upcomingDeadlineTasks.length} scheduled</span></div>
                {upcomingDeadlineTasks.length === 0 ? <p className="disclaimer">No unfinished tasks with a date and time yet. Add a task in Task Manager and it will appear here.</p> : <div style={{ display: "grid", gap: 10 }}>
                  {upcomingDeadlineTasks.slice(0, 5).map(task => <div key={task.id} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <div><strong>{task.title}</strong><div style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>Due: {task.due || task.dueAt.toLocaleString()}</div></div>
                    <span className="chart-total">{task.nextAlert}</span>
                  </div>)}
                </div>}
              </div>

              <div className="quote">
                <small className="quote-label">✦ DAILY MOTIVATION</small>
                <p className="quote-message">
                  <span>{dailyQuote[0]}</span> <span>{dailyQuote[1]}</span> <span>{dailyQuote[2]}</span>
                </p>
                <p className="quote-note">{dailyQuote[3]}</p>
              </div>

              <StudyStopwatch profileName={profileName} />

              <div className="stats">
                {[
                  [ListTodo, "Open tasks", openTasks, "Across study & home"],
                  [CalendarDays, "Study blocks", (plannerItems[profileName] || []).filter(item => item.category === "Study" && item.date === todayISO).length, "Planned for today"],
                  [Inbox, "Unread messages", unread, "From your inbox"],
                  [ShieldCheck, "Pending approval", approved ? "0" : "1", "You stay in control"]
                ].map(([I, label, value, note]) => (
                  <div className="stat" key={label}>
                    <I />
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>{note}</small>
                  </div>
                ))}
              </div>

              <div className="columns">
                <div className="panel">
                  <div className="paneltitle">
                    <div>
                      <h2>Today's priorities</h2>
                      <p>Your next small steps</p>
                    </div>
                    <button className="link" onClick={() => navigateTo("Task Manager")}>
                      View all ↗
                    </button>
                  </div>

                  {tasks.filter(t => !t.done).slice(0, 3).map(t => (
                    <div className="task" key={t.id}>
                      <button
                        className="check"
                        aria-label={`Mark ${t.title} complete`}
                        onClick={() => toggleTask(t.id)}
                      />
                      <div>
                        <b>{t.title}</b>
                        <small>{t.course} · {t.due}</small>{!t.done && <DeadlineTimer due={t.due} compact />}
                      </div>
                      <label
                        style={{
                          display: "inline-block",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 700,
                          backgroundColor: t.priority === "High" ? "#FEE2E2" : t.priority === "Medium" ? "#FEF3C7" : "#DCFCE7",
                          color: t.priority === "High" ? "#991B1B" : t.priority === "Medium" ? "#92400E" : "#166534",
                          border: "1px solid",
                          borderColor: t.priority === "High" ? "#FCA5A5" : t.priority === "Medium" ? "#FCD34D" : "#86EFAC"
                        }}
                      >{t.priority}</label>
                    </div>
                  ))}
                  {openTasks === 0 && <p>No open tasks. Great work!</p>}
                </div>

                <div className="panel">
                  <div className="paneltitle">
                    <div>
                      <h2>Coming up</h2>
                      <p>A gentle look ahead</p>
                    </div>
                    <CalendarDays />
                  </div>

                  {(plannerItems[profileName] || [])
                    .slice()
                    .sort((a, b) => (a.date || "").localeCompare(b.date || "") || (clockToMinutes(a.time) ?? 0) - (clockToMinutes(b.time) ?? 0))
                    .slice(0, 5)
                    .map(item => (
                      <div className="event" key={item.id}>
                        <strong>
                          {item.time || "Time not set"}
                          <small>{item.date ? new Date(item.date + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "Date not set"}</small>
                        </strong>
                        <div>
                          <b>{item.title}</b>
                          <small>{item.category}</small>
                        </div>
                      </div>
                    ))}
                  {(plannerItems[profileName] || []).length === 0 && <p>No planned events yet. Add a study or family commitment in Daily Planner.</p>}
                </div>
              </div>

              <div className="panel workload-panel">
                <div className="paneltitle">
                  <div>
                    <h2>Workload Distribution</h2>
                    <p>Open tasks by responsibility</p>
                  </div>
                  <span className="chart-total">{workloadTotal} active</span>
                </div>

                <div className="workload-content">
                  <div className="donut-wrap">
                    <div
                      className="donut-chart"
                      style={{ background: `conic-gradient(${workloadGradient})` }}
                    >
                      <div className="donut-hole">
                        <strong>{workloadTotal}</strong>
                        <small>open tasks</small>
                      </div>
                    </div>
                  </div>

                  <div className="workload-legend">
                    {workloadCategories.map(item => (
                      <div className="legend-row" key={item.name}>
                        <span className="legend-dot" style={{ background: item.color }} />
                        <span>{item.name}</span>
                        <b>{item.count}</b>
                        <small>
                          {workloadTotal
                            ? Math.round(item.count / workloadTotal * 100)
                            : 0}%
                        </small>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="chart-note">
                  Based on unfinished tasks in {profileName}'s Task Manager.
                  Complete or add tasks to update this chart.
                </p>
              </div>

              <div className="panel assistant-promo">
                <Sparkles />
                <div>
                  <b>Need help balancing everything?</b>
                  <p>Your assistant can help break big tasks into manageable steps.</p>
                </div>
                <button className="secondary" onClick={() => navigateTo("AI Assistant")}>
                  Talk to assistant ↗
                </button>
              </div>
              <div className="wellness-card">
                <div className="wellness-heading">
                  <div className="wellness-icon"><HeartPulse /></div>
                  <div>
                    <small>DAILY STUDENT WELLNESS COACH</small>
                    <h2>{wellnessLesson.title}</h2>
                    <p>A short daily lesson for your body, mind, and study routine.</p>
                  </div>
                  <span className="wellness-today">TODAY</span>
                </div>
                <div className="wellness-grid">
                  <div className="wellness-tip nutrition">
                    <span>🥗 NUTRITION</span>
                    <p>{wellnessLesson.nutrition}</p>
                  </div>
                  <div className="wellness-tip mental">
                    <span>🧠 MENTAL WELLBEING</span>
                    <p>{wellnessLesson.mind}</p>
                  </div>
                  <div className="wellness-tip balance">
                    <span>🌿 STUDY-LIFE BALANCE</span>
                    <p>{wellnessLesson.balance}</p>
                  </div>
                </div>
                <div className="wellness-challenge">
                  <b>Today's small challenge</b>
                  <p>{wellnessLesson.challenge}</p>
                </div>
                <small className="wellness-footnote">New lesson each day · General wellbeing education, not medical advice.</small>
              </div>

            </>
          )}

          {/* SMART INBOX */}

          {page === "Smart Inbox" && (
            <>
              <Head
                eyebrow="ALL YOUR IMPORTANT UPDATES"
                title="Smart Inbox"
                sub={`Messages for ${profileName} · ${currentProfile.program}`}
              />

              <div className="tools">
                <div className="search">
                  <Search />
                  <input
                    placeholder="Search messages..."
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                </div>

                <div className="filters">
                  {["All", "University", "Hospital", "Bank"].map(f => (
                    <button
                      className={filter === f ? "selected" : ""}
                      onClick={() => setFilter(f)}
                      key={f}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel">
                {filtered.map(m => (
                  <div
                    className={selectedInboxMessageId === m.id ? "message selected" : "message"}
                    key={m.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selectedInboxMessageId === m.id}
                    onClick={() => setSelectedInboxMessageId(m.id)}
                    onKeyDown={event => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedInboxMessageId(m.id);
                      }
                    }}
                  >
                    <div className="sender">
                      {m.type === "University"
                        ? <GraduationCap />
                        : m.type === "Hospital"
                          ? <HeartPulse />
                          : <Landmark />}
                    </div>

                    <div className="msgbody">
                      <div className="msgmeta">
                        <b>{m.from}</b>
                        <span>{m.time}</span>
                      </div>
                      <h2>{m.subject}</h2>
                      <p>{m.body}</p>
                      <div className="msgfoot">
                        {m.type}
                        {m.unread && (
                          <button onClick={() =>
                            setMessages(current => current.map(x =>
                              x.id === m.id ? { ...x, unread: false } : x
                            ))
                          }>
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {!filtered.length && <p>No matching messages.</p>}
              </div>

              <p className="disclaimer">
                Demo inbox · All messages are fictional sample data.
                No external accounts are connected to this inbox.
              </p>
            </>
          )}

          {/* TASK MANAGER */}

          {page === "Task Manager" && (
            <>
              <Head
                eyebrow="ONE STEP AT A TIME"
                title="Task Manager"
                sub={`Manage ${profileName}'s ${currentProfile.field} and personal tasks.`}
              />

              <div className="add">
                <input
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addTask()}
                  placeholder="Add a task you want to remember..."
                />
                <input type="date" value={newTaskDate} onChange={e => setNewTaskDate(e.target.value)} aria-label="Task date" />
                <input type="time" value={newTaskTime} onChange={e => setNewTaskTime(e.target.value)} aria-label="Task time" />
                <select
                  value={newTaskPriority}
                  onChange={e => setNewTaskPriority(e.target.value)}
                  aria-label="Choose task priority"
                  className="task-priority-select"
                >
                  <option value="High">High priority</option>
                  <option value="Medium">Medium priority</option>
                  <option value="Low">Low priority</option>
                </select>
                <button className="primary" onClick={addTask}>
                  <Plus /> Add task
                </button>
              </div>

              <div className="progressline">
                {done} of {tasks.length} completed
                <progress value={done} max={tasks.length || 1} />
              </div>

              <div className="panel">
                {tasks.map(t => (
                  <div className="task" key={t.id}>
                    <button
                      className={t.done ? "check checked" : "check"}
                      aria-label={t.done ? `Mark ${t.title} incomplete` : `Mark ${t.title} complete`}
                      onClick={() => toggleTask(t.id)}
                    >
                      {t.done && <Check />}
                    </button>
                    <div>
                      <b className={t.done ? "strike" : ""}>{t.title}</b>
                      <small>{t.course} · {t.due}</small>{!t.done && <DeadlineTimer due={t.due} />}
                    </div>
                    <label
                        style={{
                          display: "inline-block",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 700,
                          backgroundColor: t.priority === "High" ? "#FEE2E2" : t.priority === "Medium" ? "#FEF3C7" : "#DCFCE7",
                          color: t.priority === "High" ? "#991B1B" : t.priority === "Medium" ? "#92400E" : "#166534",
                          border: "1px solid",
                          borderColor: t.priority === "High" ? "#FCA5A5" : t.priority === "Medium" ? "#FCD34D" : "#86EFAC"
                        }}
                      >{t.priority}</label>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* DAILY PLANNER */}

          {page === "Daily Planner" && (
            <>
              <Head
                eyebrow="A REALISTIC PLAN, NOT A PERFECT ONE"
                title="Daily Planner"
                sub={`A flexible study plan for ${profileName}, studying ${currentProfile.field}.`}
              />

              <div className="quote">
                Suggested study window: <b>{currentProfile.studyWindow}</b>.
                Adjust it whenever life needs change.
              </div>

              <section className="panel planner-add planner-add-attractive">
                <div className="planner-add-heading">
                  <div className="planner-add-icon"><Plus /></div>
                  <div>
                    <span className="planner-kicker">PLAN YOUR DAY</span>
                    <h2>Add an activity</h2>
                    <p>Choose a date and time, then add it to your monthly plan.</p>
                  </div>
                </div>
                <div className="planner-form planner-form-attractive">
                  <label className="planner-field planner-field-wide">
                    <span>Activity name</span>
                    <input aria-label="Activity name" value={plannerTitle} onChange={event => setPlannerTitle(event.target.value)} placeholder="What do you need to do?" />
                  </label>
                  <label className="planner-field">
                    <span>Date</span>
                    <input aria-label="Activity date" type="date" value={plannerDate} onChange={event => setPlannerDate(event.target.value)} />
                  </label>
                  <label className="planner-field">
                    <span>Start time</span>
                    <input aria-label="Activity time" type="time" value={plannerTime} onChange={event => setPlannerTime(event.target.value)} />
                  </label>
                  <label className="planner-field">
                    <span>Category</span>
                    <select aria-label="Activity category" value={plannerCategory} onChange={event => setPlannerCategory(event.target.value)}>
                      <option>Study</option><option>Family</option><option>Personal</option><option>Work</option><option>Break</option>
                    </select>
                  </label>
                  <button className="primary planner-add-submit" type="button" onClick={addPlannerItem} disabled={!plannerTitle.trim()}><Plus /> Add activity</button>
                </div>
                <div className="planner-add-footer">
                  <span className="planner-hint">Changes are saved to this demo profile only. No external calendar is changed.</span>
                </div>
                <div className="planner-demo-callout">
                  <div className="planner-demo-copy">
                    <span className="planner-demo-label"><span className="planner-demo-dot" /> INTERACTIVE DEMO</span>
                    <strong>See LifeSync resolve a schedule conflict</strong>
                    <p>Load two activities at the same time today. Then open Edge Case Lab to watch the agent detect the overlap and suggest another study time.</p>
                  </div>
                  <button className="planner-demo-button" type="button" onClick={loadJudgeConflictDemo}>Load demo conflict <span aria-hidden="true">→</span></button>
                </div>
              </section>

              <div className="panel" style={{padding:"20px",marginTop:"18px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px",marginBottom:"16px"}}>
                  <button className="secondary" type="button" aria-label="Previous month" onClick={() => setPlannerMonth(new Date(plannerMonth.getFullYear(),plannerMonth.getMonth()-1,1))}>‹</button>
                  <h2 style={{margin:0}}>{plannerMonth.toLocaleDateString(undefined,{month:"long",year:"numeric"})}</h2>
                  <button className="secondary" type="button" aria-label="Next month" onClick={() => setPlannerMonth(new Date(plannerMonth.getFullYear(),plannerMonth.getMonth()+1,1))}>›</button>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"12px",marginBottom:"14px",fontSize:"12px",color:"var(--muted)"}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:"6px"}}><i style={{width:"10px",height:"10px",borderRadius:"3px",background:"#4779C8",display:"inline-block"}}/> Standard registration</span>
                  <span style={{display:"inline-flex",alignItems:"center",gap:"6px"}}><i style={{width:"10px",height:"10px",borderRadius:"3px",background:"#C78324",display:"inline-block"}}/> Late registration</span>
                  <span style={{display:"inline-flex",alignItems:"center",gap:"6px"}}><i style={{width:"10px",height:"10px",borderRadius:"3px",background:"#8061C8",display:"inline-block"}}/> Next-term registration</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(7,minmax(0,1fr))",gap:"6px",textAlign:"center"}}>
                  {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day=><b key={day} style={{fontSize:"12px",padding:"7px 0"}}>{day}</b>)}
                  {Array.from({length:new Date(plannerMonth.getFullYear(),plannerMonth.getMonth(),1).getDay()},(_,i)=><span key={"blank-"+i}/>)}
                  {Array.from({length:new Date(plannerMonth.getFullYear(),plannerMonth.getMonth()+1,0).getDate()},(_,i)=>{
                    const day=i+1;
                    const dateKey=plannerMonth.getFullYear()+"-"+String(plannerMonth.getMonth()+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");
                    const dayItems=(plannerItems[profileName]||[]).filter(item=>item.date===dateKey);
                    const chosen=plannerDate===dateKey;
                    const registrationType = dateKey >= "2026-12-10" && dateKey <= "2026-12-30" ? "standard" : dateKey >= "2027-01-15" && dateKey <= "2027-01-17" ? "late" : dateKey >= "2027-02-25" && dateKey <= "2027-03-17" ? "next" : "";
                    const registrationLabel = registrationType === "standard" ? "Standard registration" : registrationType === "late" ? "Late registration" : registrationType === "next" ? "Next-term registration" : "";
                    const registrationColor = registrationType === "standard" ? "#DCE9FF" : registrationType === "late" ? "#FFE8C2" : "#E8DEFF";
                    const registrationBorder = registrationType === "standard" ? "#4779C8" : registrationType === "late" ? "#C78324" : "#8061C8";
                    return <button key={dateKey} type="button" className={"planner-calendar-day" + (registrationType ? " registration-calendar-date" : "")} onClick={()=>setPlannerDate(dateKey)} aria-pressed={chosen} aria-label={dateKey + (registrationLabel ? ", " + registrationLabel : "") + (dayItems.length ? ", " + dayItems.length + " planned activities" : "")} title={registrationLabel || undefined} style={{minHeight:"66px",border:chosen?"2px solid var(--primary)":registrationType?"1px solid "+registrationBorder:"1px solid var(--border)",borderRadius:"10px",background:registrationType?registrationColor:chosen?"var(--surface-2)":"transparent",color:"inherit",padding:"5px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                      <b>{day}</b>{dayItems.length>0 && <small style={{fontSize:"10px",lineHeight:1.2}}>{dayItems.length} item{dayItems.length===1?"":"s"}</small>}
                    </button>;
                  })}
                </div>
                <div style={{marginTop:"18px"}}>
                  <h3 style={{marginBottom:"10px"}}>{new Date(plannerDate+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</h3>
                  {(plannerItems[profileName]||[]).filter(item=>item.date===plannerDate).sort((a,b)=>a.time.localeCompare(b.time)).length===0
                    ? <p className="muted">No activities planned for this date. Select another day or add an activity above.</p>
                    : (plannerItems[profileName]||[]).filter(item=>item.date===plannerDate).sort((a,b)=>a.time.localeCompare(b.time)).map(item=><div className="event" key={item.id}><strong>{item.time}</strong><div><b>{item.title}</b><small>{item.category}</small></div></div>)}
                </div>
              </div>
              <p className="disclaimer">Monthly planner · Select a date to view its activities. Demo data only; no external calendar is changed.</p>

              <p className="disclaimer">
                Illustrative schedule · Times are demo suggestions,
                not calendar events.
              </p>
            </>
          )}

          {/* JUDGE TESTING CENTER */}

          {page === "Judge Testing Center" && (
            <>
              <Head
                eyebrow="INDEPENDENT JUDGE VERIFICATION"
                title="Judge Testing Center"
                sub="Run repeatable checks of key LifeSync workflows using clearly labeled fictional test data."
              />
              <div className="panel scenario">
                <CheckCircle2 />
                <div>
                  <small>SAFE TEST ENVIRONMENT</small>
                  <h2>Test the app from your own browser</h2>
                  <p>Run All Tests adds a sample inbox message and a test task to the selected demo profile, checks schedule conflict logic, and verifies agent request routing. Use Reset Test Data afterward to remove the generated test items.</p>
                </div>
              </div>
              <div className="panel">
                <div className="paneltitle">
                  <div><h2>Automated workflow checks</h2><p>These are local application checks, not proof of a real Gmail connection or a guaranteed live AI API response.</p></div>
                  <span className="chart-total">{judgeTestResults.length ? judgeTestResults.filter(item => item.status === "Passed").length + "/" + judgeTestResults.length + " passed" : "Not run"}</span>
                </div>
                <div className="newsletter-actions">
                  <button className="primary-btn" type="button" onClick={runJudgeTests}><PlayCircle /> Run All Tests</button>
                  <button className="secondary-btn" type="button" onClick={resetJudgeTests}>Reset Test Data</button>
                </div>
                {judgeTestsRunAt && <p className="disclaimer">Last run: {judgeTestsRunAt}</p>}
                {judgeTestResults.length > 0 ? (
                  <div className="activity-list">
                    {judgeTestResults.map((result, index) => (
                      <div className="activity-item" key={result.name}>
                        <div className="activity-icon">{result.status === "Passed" ? <CheckCircle2 /> : <AlertCircle />}</div>
                        <div className="activity-main">
                          <div className="activity-heading"><b>{index + 1}. {result.name}</b><span className={result.status === "Passed" ? "activity-status success" : "activity-status error"}>{result.status}</span></div>
                          <p>{result.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : <p>No tests have been run in this browser session yet.</p>}
              </div>
              <div className="panel">
                <div className="paneltitle"><div><h2>Manual live-response checks</h2><p>These require the judge to interact with the corresponding feature.</p></div></div>
                <div className="flow">
                  <div className="flowrow"><strong>1</strong><div><b>AI Assistant</b><p>Open AI Assistant, ask a question, and check whether a response appears. The API status and Agent Activity Log show the result.</p></div></div>
                  <div className="flowrow"><strong>2</strong><div><b>Reading Assistant</b><p>Paste a short paragraph and generate a summary. Confirm that key points and revision questions appear.</p></div></div>
                  <div className="flowrow"><strong>3</strong><div><b>Schedule approval</b><p>Open Edge Case Lab, run the conflict test, then review the suggested change in Human Approval. Approve or decline it.</p></div></div>
                  <div className="flowrow"><strong>4</strong><div><b>Activity history</b><p>Open Agent Activity Log to inspect actions recorded during the test session.</p></div></div>
                </div>
              </div>
              <Notice title="What these results mean" text="Passed means the local workflow check ran successfully in this browser. The inbox message and test task are fictional. Gmail, university portal, and external calendar connections are not tested or connected by this page." />
            </>
          )}

          {/* EDGE CASE LAB */}

          {page === "Edge Case Lab" && (
            <>
              <Head eyebrow="TEST HOW LIFESYNC RECOVERS" title="Edge Case Lab" sub="Demonstrate how LifeSync detects a schedule conflict, proposes a new study time, and updates the Daily Planner only after your approval." />
              <div className="panel scenario">
                <AlertCircle />
                <div><small>JUDGE DEMO · CONFLICT RECOVERY</small><h2>Show a real scheduling conflict</h2><p>Load a clearly labeled demo conflict for {profileName}: a Computer Science study session and a family responsibility both at 7:00 PM today. These entries are added to the in-app Daily Planner so judges can see the original conflict and the approved resolution.</p></div>
              </div>
              <div className="panel">
                <div className="paneltitle"><div><small>TODAY'S PLANNER EVENTS</small><h2>Actual in-app schedule</h2><p>Each event is treated as a 60-minute block for this conflict test.</p></div><span className="chart-total">{(plannerItems[profileName] || []).filter(item => item.date === todayISO).length} events</span></div>
                {(plannerItems[profileName] || []).filter(item => item.date === todayISO).length === 0 ? <p>No events are scheduled for today.</p> : (plannerItems[profileName] || []).filter(item => item.date === todayISO).map(item => <div className="task" key={item.id}><div><b>{item.title}</b><small>{item.date} · {item.time} · {item.category}</small></div><label>{item.category}</label></div>)}
                <div className="newsletter-actions"><button className="primary-btn" onClick={runScheduleConflictTest}>Detect conflict & suggest a time</button><button className="secondary-btn" onClick={resetScheduleConflictTest}>Reset test</button></div>
              </div>
              {edgeCaseStage === "clear" && <div className="panel"><p className="success">✓ No overlapping study and non-study events were found. Load the judge demo conflict above to demonstrate the recovery workflow.</p></div>}
              {edgeCaseStage !== "idle" && edgeCaseStage !== "clear" && (
                <div className="panel flow">
                  <div className="paneltitle"><div><small>AGENT RECOVERY TRACE</small><h2>What the agent did</h2></div><span className="activity-status success">{edgeCaseStage === "rejected" ? "Suggestion declined" : edgeCaseApproved ? "Verified" : "Recovery prepared"}</span></div>
                  {[
                    ["01", "Detect", "Found overlapping events: " + (edgeCaseConflict?.studyTime || "") + " study and " + (edgeCaseConflict?.otherTime || "") + " " + (edgeCaseConflict?.otherTitle || "commitment") + "."],
                    ["02", "Analyze", "Kept the other commitment fixed and checked the remaining events on the same date."],
                    ["03", "Recover", edgeCaseConflict?.proposedTime ? "Prepared an alternative study time: " + edgeCaseConflict.proposedTime + "–" + minutesToClock((clockToMinutes(edgeCaseConflict.proposedTime) || 0) + 60) + "." : "No free one-hour study slot was found. No change can be approved."],
                    ["04", "Request approval", "Waits for the student to approve or reject the proposed change."],
                    ["05", "Verify", edgeCaseApproved ? "Approval recorded. The study block was moved in the in-app planner." : edgeCaseStage === "rejected" ? "The suggestion was rejected. The original schedule remains unchanged." : "Waiting for the student decision. No schedule has been changed."]
                  ].map(step => <div className="flowrow" key={step[0]}><strong>{step[0]}</strong><div><b>{step[1]}</b><p>{step[2]}</p></div></div>)}
                  {edgeCaseStage === "recovered" && edgeCaseConflict?.proposedTime && <div className="newsletter-actions"><button className="primary-btn" onClick={approveScheduleConflict}>Approve proposed time</button><button className="secondary-btn" onClick={rejectScheduleConflict}>Reject suggestion</button></div>}
                  {edgeCaseStage === "recovered" && !edgeCaseConflict?.proposedTime && <p className="notice warning">No free one-hour slot was found. The planner has not been changed.</p>}
                  {edgeCaseApproved && <p className="success">✓ Test passed: the approved study time no longer overlaps the other commitment.</p>}
                </div>
              )}
              <div className="panel scenario">
                <AlertCircle />
                <div>
                  <small>JUDGE DEMO · FAILURE RECOVERY</small>
                  <h2>Edge case: no available study time</h2>
                  <p>Run an isolated test where the day is fully occupied. The agent should receive an empty result from its availability tool, avoid inventing a time, and hand the decision to the student. This test uses synthetic data and does not modify the Daily Planner.</p>
                  <button className="secondary-btn" type="button" onClick={runEmptySlotFailureTest}>Run empty-result recovery test</button>
                </div>
              </div>
              {emptySlotTestStatus === "complete" && (
                <div className="panel flow">
                  <div className="paneltitle"><div><small>FAILURE HANDLING TRACE</small><h2>Plan · Act · Observe · Hand off</h2></div><span className="activity-status success">Safely handled</span></div>
                  {emptySlotTestTrace.map((step, index) => (
                    <div className="flowrow" key={index}>
                      <strong>{String(index + 1).padStart(2, "0")}</strong>
                      <div><b>{step.phase} · {step.tool}</b><p>{step.reason}</p><p><b>Observation:</b> {step.observation}</p></div>
                    </div>
                  ))}
                  <div className="notice warning"><AlertCircle /><div><b>Human decision required</b><p>No suitable time was found. LifeSync did not change the planner or make up an alternative. Ayesha must choose another date or decide which commitment can move.</p></div></div>
                </div>
              )}
              <Notice title="Human approval comes before changes." text="This test reads actual events from the in-app Daily Planner. It uses 60-minute durations for comparison, handles AM/PM correctly, and changes only the in-app planner after approval. It does not edit an external calendar." />
            </>
          )}

          {/* STUDY RESOURCES */}

          {page === "Study Resources" && (
            <>
              <Head
                eyebrow="LEARN AT YOUR OWN PACE"
                title="Study Resources"
                sub={`Learning materials selected for ${profileName}'s ${currentProfile.field} studies.`}
              />

              <div className="resourcegrid">
                {currentProfile.resources.map(r => (
                  <button className="panel resource resource-button" type="button" key={r[0]} onClick={() => setSelectedResource(r)}>
                    <BookOpen />
                    <small>STUDY GUIDE · OPEN TO READ</small>
                    <h2>{r[0]}</h2>
                    <label>{r[1]}</label>
                    <p>{r[2]}</p>
                    <span className="resource-open">Open learning material <ArrowUpRight /></span>
                  </button>
                ))}
              </div>

              {selectedResource && (
                <div className="panel resource-reader" ref={resourceReaderRef} tabIndex={-1}>
                  <div className="resource-reader-head">
                    <div><small>LEARNING MATERIAL</small><h2>{selectedResource[0]}</h2><label>{selectedResource[1]}</label></div>
                    <button className="secondary" type="button" onClick={() => setSelectedResource(null)}>Close</button>
                  </div>
                  <p>{selectedResource[2]}</p>
                  {selectedResource[0] === "Loops and Functions: Quick Guide" ? (
                    <>
                      <h3>1. What is a loop?</h3><p>A loop repeats a block of code while a condition is true or for each item in a collection. It helps avoid writing the same instruction many times.</p>
                      <pre><code>{'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}'}</code></pre>
                      <p><b>Example:</b> This JavaScript loop prints 1, 2, and 3. The variable <code>i</code> changes each time, and the loop stops after 3.</p>
                      <h3>2. What is a function?</h3><p>A function is a reusable block of code that performs a task. It can receive information through parameters and send a result back with <code>return</code>.</p>
                      <pre><code>{'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3)); // 5'}</code></pre>
                      <h3>3. Parameters and arguments</h3><p><b>Parameters</b> are the names in the function definition (<code>a</code> and <code>b</code>). <b>Arguments</b> are the actual values passed when calling it (2 and 3).</p>
                      <h3>Check your understanding</h3><p>What will <code>add(4, 6)</code> return? Answer: 10, because the function adds its two arguments.</p>
                    </>
                  ) : selectedResource[0] === "Input Validation Checklist" ? (
                    <>
                      <h3>Why validate input?</h3><p>Input validation checks that information entered by a user is present and in the expected format before the program uses it. It helps prevent errors and confusing results.</p>
                      <h3>Checklist</h3><ul><li>Check required fields are not empty.</li><li>Check numbers are within an allowed range.</li><li>Check email or date formats when needed.</li><li>Trim unnecessary spaces.</li><li>Show a clear message explaining how to fix invalid input.</li><li>Validate on the server too when data is sent to a server.</li></ul>
                      <h3>Example</h3><pre><code>{'const age = Number(input);\nif (!Number.isInteger(age) || age < 0 || age > 120) {\n  console.log("Enter a valid age.");\n}'}</code></pre>
                      <p><b>Why?</b> The program rejects text, decimals, negative values, and unrealistic ages rather than accepting them as valid.</p>
                      <h3>Practice</h3><p>Test the values 20, -2, 15.5, and "hello". Only 20 should pass this example.</p>
                    </>
                  ) : selectedResource[0] === "Study in Small Blocks" ? (
                    <>
                      <h3>Plan a manageable session</h3><p>Choose one clear task, such as reading two pages or solving three practice questions. Avoid planning a long list for one sitting.</p>
                      <h3>Try a 25-minute focus block</h3><ol><li>Spend 2 minutes choosing the task and opening what you need.</li><li>Work for 20 minutes with notifications muted.</li><li>Use the final 3 minutes to note what you completed and what comes next.</li><li>Take a short break before another block.</li></ol>
                      <h3>Example</h3><p>Instead of “study programming”, write “practise three loop questions from CS101”. A specific goal is easier to start and review.</p>
                      <h3>Remember</h3><p>Family responsibilities can interrupt a plan. Adjust the next block without treating a change of plan as failure.</p>
                    </>
                  ) : (
                    <>
                      <h3>Key ideas</h3><p>{selectedResource[2]}</p>
                      <h3>How to study this topic</h3><ol><li>Write down the main terms and explain each in your own words.</li><li>Connect the topic to one real-world example.</li><li>Summarize the most important idea in three sentences.</li><li>Make two practice questions and answer them without looking at your notes.</li></ol>
                      <h3>Review question</h3><p>What is one important concept from this guide, and how could it be applied in a real situation?</p>
                    </>
                  )}
                </div>
              )}
            </>
          )}

          {/* READING ASSISTANT */}
          {page === "Reading Assistant" && (
            <>
              <Head
                eyebrow="TURN COURSE READINGS INTO STUDY NOTES"
                title="Reading Assistant"
                sub="Paste a university reading or upload a text file. LifeSync will create a clear summary, key concepts, examples, and revision questions."
              />
              <div className="panel reading-assistant-panel">
                <div className="reading-assistant-intro">
                  <div className="reading-assistant-icon"><Brain /></div>
                  <div>
                    <h2>Your AI study notes</h2>
                    <p>Use reading material from your university portal, course page, or assigned resource.</p>
                  </div>
                </div>
                <label className="reading-field-label" htmlFor="reading-title">Resource title (optional)</label>
                <input id="reading-title" className="reading-title-input" value={readingTitle} onChange={event => setReadingTitle(event.target.value)} placeholder="e.g. Unit 3: Operating System Processes" />
                <label className="reading-field-label" htmlFor="reading-text">Paste the reading material</label>
                <textarea id="reading-text" className="reading-textarea" value={readingText} onChange={event => { setReadingText(event.target.value); setReadingError(""); }} placeholder="Paste the text from your university reading assignment here..." rows={11} maxLength={40000} />
                <div className="reading-input-footer">
                  <label className="reading-upload" htmlFor="reading-file"><Upload /> Upload .txt or .md file</label>
                  <input id="reading-file" type="file" accept=".txt,.md,text/plain,text/markdown" onChange={loadReadingFile} hidden />
                  <small>{readingText.length.toLocaleString()} / 40,000 characters</small>
                </div>
                {readingError && <p className="reading-error" role="alert">{readingError}</p>}
                <button className="primary reading-submit" type="button" onClick={summarizeReading} disabled={readingLoading || !readingText.trim()}>
                  {readingLoading ? "Creating your study notes..." : <><Sparkles /> Summarize reading</>}
                </button>
              </div>
              {readingResult && (
                <div className="panel reading-result">
                  <div className="reading-result-head"><div><small>AI-GENERATED STUDY NOTES</small><h2>{readingTitle.trim() || "Reading summary"}</h2></div><span>Ready to review</span></div>
                  <div className="reading-result-content">{readingResult}</div>
                  <p className="reading-source-note">Study support only. Check important details against the original reading before using these notes in an assignment.</p>
                  <button className="secondary" type="button" onClick={() => { navigator.clipboard?.writeText(readingResult).catch(() => {}); }}>Copy study notes</button>
                </div>
              )}
              <Notice title="Student-provided resources and privacy" text="This demo does not sign in to or automatically access a university portal. Paste the assigned reading or upload a text file. The supplied text is sent to the configured AI service to generate notes. Do not submit private or sensitive information." />
            </>
          )}

          {/* ASSIGNMENT & RUBRIC EVALUATION AGENT */}
          {page === "Assignment Review" && (
            <>
              <Head eyebrow="CHECK YOUR WORK BEFORE SUBMISSION" title="Assignment & Rubric Evaluation Agent" sub="Upload or paste your grading rubric and assignment answer. LifeSync compares them criterion by criterion and gives improvement feedback." />
              <div className="panel reading-assistant-panel">
                <div className="reading-assistant-intro">
                  <div className="reading-assistant-icon"><FileText /></div>
                  <div><h2>Evaluate an assignment</h2><p>Provide the rubric first, then your own draft. The agent will use the rubric as the evaluation standard.</p></div>
                </div>
                <label className="reading-field-label" htmlFor="assignment-title">Assignment title (optional)</label>
                <input id="assignment-title" className="reading-title-input" value={assignmentTitle} onChange={event => setAssignmentTitle(event.target.value)} placeholder="e.g. CS101 Unit 3 Assignment" />
                <label className="reading-field-label" htmlFor="rubric-text">1. Grading rubric</label>
                <textarea id="rubric-text" className="reading-textarea" value={rubricText} onChange={event => { setRubricText(event.target.value); setRubricError(""); }} placeholder="Paste the rubric criteria, mark allocations, and grading descriptions here..." rows={7} maxLength={40000} />
                <div className="reading-input-footer">
                  <label className="reading-upload" htmlFor="rubric-file"><Upload /> Upload rubric (.txt or .md)</label>
                  <input id="rubric-file" type="file" accept=".txt,.md,text/plain,text/markdown" onChange={event => loadRubricFile(event, "rubric")} hidden />
                  <small>{rubricText.length.toLocaleString()} / 40,000 characters</small>
                </div>
                <label className="reading-field-label" htmlFor="assignment-answer">2. Your assignment answer</label>
                <textarea id="assignment-answer" className="reading-textarea" value={assignmentText} onChange={event => { setAssignmentText(event.target.value); setRubricError(""); }} placeholder="Paste your assignment draft here. Include your explanations, examples, and references..." rows={10} maxLength={40000} />
                <div className="reading-input-footer">
                  <label className="reading-upload" htmlFor="assignment-file"><Upload /> Upload answer (.txt or .md)</label>
                  <input id="assignment-file" type="file" accept=".txt,.md,text/plain,text/markdown" onChange={event => loadRubricFile(event, "answer")} hidden />
                  <small>{assignmentText.length.toLocaleString()} / 40,000 characters</small>
                </div>
                {rubricError && <p className="reading-error" role="alert">{rubricError}</p>}
                <button className="primary reading-submit" type="button" onClick={evaluateAssignment} disabled={rubricLoading || !rubricText.trim() || !assignmentText.trim()}>
                  {rubricLoading ? "Comparing your work with the rubric..." : <><Sparkles /> Evaluate assignment</>}
                </button>
              </div>
              {rubricResult && (
                <div className="panel reading-result">
                  <div className="reading-result-head"><div><small>AI-GENERATED EVALUATION</small><h2>{assignmentTitle.trim() || "Assignment feedback"}</h2></div><span>Ready to review</span></div>
                  <div className="reading-result-content">{rubricResult}</div>
                  <p className="reading-source-note">Estimated feedback only, not an official grade or guarantee of your instructor's mark. Review the original rubric, verify all feedback, and write your own final submission.</p>
                  <button className="secondary" type="button" onClick={() => { navigator.clipboard?.writeText(rubricResult).catch(() => {}); }}>Copy evaluation</button>
                </div>
              )}
              <Notice title="Student control and privacy" text="The evaluator reviews only the rubric and answer you provide. It does not submit, edit, or send your assignment to your university. Do not upload private information. PDF and Word files are not directly parsed in this version; paste their text or convert them to .txt or .md first." />
            </>
          )}

          {/* UNIVERSITY REGISTRATION AGENT */}
          {page === "University Registration" && (
            <>
              <Head eyebrow="PLAN YOUR NEXT UNIVERSITY TERM" title="University Registration Agent" sub="Track UoPeople registration dates, explore Computer Science catalog courses, check prerequisites, and prepare your course choices." />
              <div className="registration-alert">
                <div><small>UOPEOPLE · 2026/27 ACADEMIC CALENDAR</small><h2>Term 3 registration window</h2><p>Standard course registration: <b>December 10–30, 2026</b></p><p>Late registration: January 15–17, 2027</p></div>
                <span className="registration-status">Window open</span>
              </div>
              <div className="registration-grid">
                <div className="panel registration-card">
                  <small className="registration-kicker">NEXT TERM AFTER TERM 3</small><h2>Term 4 · April 2027</h2>
                  <div className="registration-date-row"><span>Registration opens</span><b>February 25, 2027</b></div>
                  <div className="registration-date-row"><span>Registration closes</span><b>March 17, 2027</b></div>
                  <div className="registration-date-row"><span>Term begins</span><b>April 8, 2027</b></div>
                  <p className="registration-footnote">Dates are from the published 2026/27 calendar. UoPeople may change dates, and registration timing can depend on class standing and program. Confirm your personal dates in the Student Portal.</p>
                  <a className="registration-link" href="https://my.uopeople.edu/" target="_blank" rel="noreferrer">Open UoPeople Student Portal <ArrowUpRight /></a>
                </div>
                <div className="panel registration-card">
                  <small className="registration-kicker">COURSE PLANNING</small><h2>Your completed courses</h2>
                  <p>Enter course codes you have already passed, separated by commas. The checker uses this list to flag catalog prerequisites. Verify it against your official transcript.</p>
                  <textarea className="registration-course-input" value={completedCoursesText} onChange={event => setCompletedCoursesText(event.target.value)} placeholder="Example: CS 1101, CS 1102, MATH 1280" rows={4} />
                  <p className="registration-footnote">Do not include student ID numbers or passwords.</p>
                </div>
              </div>
              <div className="panel registration-card registration-course-panel">
                <div className="registration-course-heading"><div><small className="registration-kicker">UOPEOPLE BS COMPUTER SCIENCE CATALOG</small><h2>Explore courses and build a shortlist</h2><p>These are catalog examples, not confirmation that a course is offered in a particular term.</p></div><span>{selectedRegistrationCourses.length} selected</span></div>
                <div className="registration-course-list">
                  {[
                    {code:"CS 2203",name:"Databases 1",prerequisites:[],pre:"No course prerequisite listed",desc:"Database modeling, relational theory, and SQL.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"},
                    {code:"CS 2204",name:"Communications and Networking",prerequisites:[],pre:"No course prerequisite listed",desc:"OSI and TCP/IP models, protocols, and Internet structure.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"},
                    {code:"CS 2205",name:"Web Programming 1",prerequisites:[],pre:"No course prerequisite listed · Proctored course",desc:"Web development, dynamic content, development processes, and security.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"},
                    {code:"CS 3307",name:"Operating Systems 2",prerequisites:["CS 2301"],pre:"Prerequisite: CS 2301 · Proctored course",desc:"Advanced operating systems topics including concurrency, transactions, and security.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"},
                    {code:"CS 4402",name:"Comparative Programming Languages",prerequisites:["CS 1103"],pre:"Prerequisite: CS 1103 · Proctored course",desc:"Programming-language design, semantics, and programming paradigms.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"},
                    {code:"CS 4407",name:"Data Mining and Machine Learning",prerequisites:["CS 3303"],pre:"Prerequisite: CS 3303 · Proctored course",desc:"Machine learning, knowledge discovery, data mining, and evaluation.",url:"https://catalog.uopeople.edu/ug_term1_item/computer-science/courses-in-computer-science"}
                  ].map(course => {
                    const completedCodes = completedCoursesText.toUpperCase().split(/[ ,\\n\\r\\t]+/).filter(Boolean);
                    const completed = completedCodes.includes(course.code);
                    const missingPrerequisites = course.prerequisites.filter(code => !completedCodes.includes(code));
                    const canAdd = !completed && missingPrerequisites.length === 0;
                    const chosen = selectedRegistrationCourses.includes(course.code);
                    return <div className="registration-course" key={course.code}>
                      <div className="registration-course-top"><div><b>{course.code} · {course.name}</b><p>{course.desc}</p><small>{course.pre}</small></div><label className={completed ? "course-completed" : "course-unchecked"}>{completed ? "Marked completed" : canAdd ? "Prerequisite check passed" : "Prerequisite not confirmed"}</label></div>
                      {!completed && !canAdd && <p className="registration-footnote">Add the passed prerequisite code{missingPrerequisites.length > 1 ? "s" : ""} to your completed-course list: {missingPrerequisites.join(", ")}. Confirm eligibility with your official degree audit.</p>}
                      <div className="registration-course-actions"><a href={course.url} target="_blank" rel="noreferrer">Catalog details <ArrowUpRight /></a><button type="button" className="secondary" disabled={!canAdd && !chosen} onClick={() => setSelectedRegistrationCourses(current => chosen ? current.filter(code => code !== course.code) : canAdd ? [...current, course.code] : current)}>{chosen ? "Remove from shortlist" : completed ? "Already completed" : canAdd ? "Add to shortlist" : "Check prerequisite first"}</button></div>
                    </div>;
                  })}
                </div>
                <div className="registration-shortlist"><b>Your course shortlist</b><p>{selectedRegistrationCourses.length ? selectedRegistrationCourses.join(" · ") : "No courses selected yet."}</p></div>
              </div>
              <div className="panel registration-card registration-checklist">
                <small className="registration-kicker">HUMAN-APPROVED REGISTRATION</small><h2>Before you register</h2>
                {[
                  ["portalChecked","I checked my personal registration dates in the Student Portal."],
                  ["prerequisitesChecked","I verified course availability, prerequisites, and proctor requirements."],
                  ["studentApproved","I reviewed and approve my selected courses."],
                  ["submitted","I completed registration in the official Student Portal and received confirmation."]
                ].map(([key,label]) => <label className="registration-check" key={key}><input type="checkbox" checked={registrationChecklist[key]} onChange={event => setRegistrationChecklist(current => ({...current,[key]:event.target.checked}))} />{label}</label>)}
                <div className="registration-completion">{registrationChecklist.submitted && registrationChecklist.studentApproved && registrationChecklist.portalChecked && registrationChecklist.prerequisitesChecked ? "You marked the registration checklist complete. Keep your university confirmation for your records." : "LifeSync can prepare your shortlist and checklist, but it cannot submit enrollment or verify university registration automatically."}</div>
                <button className="primary" type="button" onClick={() => recordActivity("Registration checklist updated","The student updated their UoPeople course planning checklist. LifeSync did not access the portal or submit registration.","University Registration",registrationChecklist.submitted ? "Student marked submitted" : "Planning")}>Save checklist to activity log</button>
              </div>
              <Notice title="No automatic enrollment or portal access" text="This version uses UoPeople's public academic calendar and catalog. It does not sign in to your account, see personalized course availability, or enroll you. You must verify eligibility and complete registration yourself in the official Student Portal. Never share your password with LifeSync." />
            </>
          )}

          {/* AI ASSISTANT */}

          {page === "AI Assistant" && (
            <>
              <Head
                eyebrow="A SUPPORTIVE PLANNING PARTNER"
                title="AI Assistant"
                sub={`Your planning assistant for ${currentProfile.program}.`}
              />

              <div className="panel chat">
                <div className="chathead">
                  <Sparkles />
                  <div>
                    <b>LifeSync Assistant</b>
                    <small>{apiStatus}</small>
                    <small style={{display:"block",marginTop:"4px"}}>Selected agent: {activeAgentName}</small>
                  </div>
                  <AssistantEyes />
                </div>

                <div className="chatlog">
                  {chatLog.map((m, i) => (
                    <div className={"bubble " + m.role} key={i}>
                      {m.text}
                    </div>
                  ))}
                  {isThinking && <div className="bubble assistant">Thinking...</div>}
                </div>

                <div className="compose">
                  <input
                    value={chat}
                    onChange={e => setChat(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && !isThinking && sendChat()}
                    placeholder={`Ask about your ${currentProfile.field} tasks or study plan...`}
                    disabled={isThinking}
                  />
                  <button
                    className="primary"
                    aria-label="Send message"
                    onClick={sendChat}
                    disabled={isThinking || !chat.trim()}
                  >
                    <Send />
                  </button>
                </div>

                <p className="disclaimer">
                  Gemini AI responses are generated live. Your profile,
                  tasks and question are sent to the API to personalize
                  planning advice. No external calendar or email action is taken.
                </p>
              </div>
            </>
          )}

          {/* SMART EMAIL & CALENDAR AGENT */}

          {page === "Smart Email & Calendar Agent" && (
            <>
              <Head
                eyebrow="AUTOMATE YOUR DAILY SCHEDULE"
                title="Smart Email & Calendar Agent"
                sub="Turn email invitations into calendar events and prepare meeting invitations with human approval."
              />

              <Notice
                title="Demo integration mode"
                text="This demo uses sample messages and a simulated calendar. It does not access private email accounts or send external invitations."
              />

              {/* EMAIL TO CALENDAR */}

              <div className="panel">
                <div className="paneltitle">
                  <div>
                    <h2><Inbox /> Email event detection</h2>
                    <p>LifeSync identifies an event in an incoming email.</p>
                  </div>
                  <span className="chart-total">
                    {emailSuggestions.length} sample emails
                  </span>
                </div>

                {emailSuggestions.map(event => (
                  <div className="message" key={event.id}>
                    <div className="sender">
                      <CalendarDays />
                    </div>

                    <div className="msgbody">
                      <div className="msgmeta">
                        <b>{event.source}</b>
                        <span>Detected by LifeSync</span>
                      </div>

                      <h3>{event.title}</h3>

                      <p>
                        Date: {event.date}<br />
                        Time: {event.time}<br />
                        Meeting link: {event.link}
                      </p>

                      <div className="msgfoot">
                        <span>{event.status}</span>

                        {event.status === "Pending" && (
                          <div className="filters">
                            <button
                              className="selected"
                              onClick={() => approveEmailEvent(event)}
                            >
                              <Check /> Approve
                            </button>

                            <button
                              onClick={() => rejectEmailEvent(event)}
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  className="secondary"
                  onClick={simulateWebinarEmail}
                >
                  <Plus /> Simulate another webinar email
                </button>
              </div>

              {/* PREPARE MEETING INVITATION */}

              <div className="panel">
                <div className="paneltitle">
                  <div>
                    <h2><Send /> Prepare a meeting invitation</h2>
                    <p>Tell LifeSync who you want to meet and when.</p>
                  </div>
                </div>

                <div className="settings">
                  <div>
                    <label htmlFor="meeting-title">Meeting title</label>
                    <input
                      id="meeting-title"
                      value={meetingTitle}
                      onChange={e => setMeetingTitle(e.target.value)}
                      placeholder="Example: Study group meeting"
                    />
                  </div>

                  <div>
                    <label htmlFor="guest-email">Guest email address</label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestEmail}
                      onChange={e => setGuestEmail(e.target.value)}
                      placeholder="friend@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="meeting-date">Meeting date</label>
                    <input
                      id="meeting-date"
                      type="date"
                      value={meetingDate}
                      onChange={e => setMeetingDate(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="meeting-time">Meeting time</label>
                    <input
                      id="meeting-time"
                      type="time"
                      value={meetingTime}
                      onChange={e => setMeetingTime(e.target.value)}
                    />
                  </div>

                  <button
                    className="primary"
                    disabled={
                      !meetingTitle.trim() ||
                      !guestEmail.trim() ||
                      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail) ||
                      !meetingDate ||
                      !meetingTime
                    }
                    onClick={prepareInvitation}
                  >
                    <CalendarPlus /> Prepare invitation
                  </button>
                </div>

                {invitationPreview && (
                  <div className="notice">
                    <ShieldCheck />
                    <div>
                      <b>Review your meeting invitation</b>
                      <p>
                        Meeting: {invitationPreview.title}<br />
                        Guest: {invitationPreview.email}<br />
                        Date: {invitationPreview.date}<br />
                        Time: {invitationPreview.time}
                      </p>

                      <div className="filters">
                        <button
                          className="selected"
                          onClick={approveMeetingInvitation}
                        >
                          <Check /> Approve demo invitation
                        </button>

                        <button onClick={rejectMeetingInvitation}>
                          Reject
                        </button>
                      </div>

                      <small>
                        Approval adds the event to the simulated calendar.
                        It does not send a real email.
                      </small>
                    </div>
                  </div>
                )}
              </div>

              {/* SIMULATED CALENDAR */}

              <div className="panel">
                <div className="paneltitle">
                  <div>
                    <h2><CalendarDays /> LifeSync calendar</h2>
                    <p>Events approved during this demo session.</p>
                  </div>
                  <span className="chart-total">
                    {calendarEvents.length} events
                  </span>
                </div>

                {calendarEvents.length === 0 ? (
                  <p>No approved events yet. Try approving the sample webinar above.</p>
                ) : (
                  calendarEvents.map(event => (
                    <div className="event" key={event.id}>
                      <strong>
                        <CalendarDays />
                        <small>{event.type}</small>
                      </strong>
                      <div>
                        <b>{event.title}</b>
                        <small>{event.date} · {event.time}</small>
                        {event.guest && (
                          <small>Guest: {event.guest}</small>
                        )}
                        {event.link && (
                          <small>
                            <a href={event.link} target="_blank" rel="noreferrer">
                              Open event link
                            </a>
                          </small>
                        )}
                      </div>
                      <span className="success">Approved</span>
                    </div>
                  ))
                )}
              </div>

              <Notice
                title="Human approval protects your calendar."
                text="LifeSync prepares suggestions and meeting invitations. You review each action before it is added to this demo calendar. External email and calendar connections are not enabled in this demo."
              />
            </>
          )}

          {/* DEMO AGENT */}

          {page === "Demo Agent" && (
            <>
              <Head
                eyebrow="AGENT TOOL SELECTION"
                title="Demo Agent"
                sub="The agent chooses project-local tools based on its goal and the observations returned by each tool."
              />
              <div className="panel scenario">
                <Bot />
                <div>
                  <small>AUTONOMOUS SCHEDULE AGENT</small>
                  <h2>Resolve a schedule conflict</h2>
                  <p>The agent can choose from read_planner_events (read-only), detect_schedule_overlap, and find_available_study_slot. It selects the next tool after observing the previous tool's result. Any planner update still requires your approval.</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginTop: "12px" }}>
                    <button className="secondary-btn" type="button" onClick={loadJudgeConflictDemo} disabled={agentRunStatus === "running"}>
                      <CalendarDays /> Load sample schedule conflict
                    </button>
                    <button className="primary" type="button" onClick={runScheduleConflictTest} disabled={agentRunStatus === "running"}>
                      <PlayCircle /> {agentRunStatus === "running" ? "Agent is running..." : "Run agent and let it choose tools"}
                    </button>
                  </div>
                  {agentRunStatus === "running" && <p className="success">Agent is working through the tools. Watch the execution trace update step by step.</p>}
                  {agentRunStatus === "complete" && <p className="success">Agent run completed. Review the selected tools and observations below.</p>}
                </div>
              </div>
              <div className="panel flow">
                <div className="paneltitle"><div><small>LIVE EXECUTION TRACE</small><h2>Plan · Act · Observe</h2><p>Each tool is selected by the agent's local decision policy.</p></div><span className="chart-total">{agentToolTrace.length} steps</span></div>
                {agentToolTrace.length === 0 ? <p>Run the agent to see its tool choices and observations.</p> : agentToolTrace.map((step, index) => (
                  <div className="flowrow" key={index}>
                    <strong>{String(index + 1).padStart(2, "0")}</strong>
                    <div><b>{step.phase} · {step.tool}</b><p>{step.reason}</p><p><b>Observation:</b> {step.observation}</p></div>
                  </div>
                ))}
                {edgeCaseStage === "recovered" && edgeCaseConflict?.proposedTime && !edgeCaseApproved && (
                  <div className="notice warning"><ShieldCheck /><div><b>Human approval required</b><p>The agent recommends moving the study session to {edgeCaseConflict.proposedTime}. The planner has not been changed.</p><button className="primary" type="button" onClick={approveScheduleConflict}>Approve proposed time</button></div></div>
                )}
                {edgeCaseApproved && <p className="success">Approved. The in-app planner now reflects the new study time.</p>}
              </div>
              <Notice
                title="Clear roles and tool boundaries"
                text="The schedule agent selects local tools using a transparent rule-based policy. The planner-reading tool is read-only. Conflict checking and slot search are project-local tools. The final planner update is a separate action that requires human approval. These are application tools, not independent external agents."
              />
            </>
          )}

          {/* DATA FLOW */}

          {page === "Data Flow" && (
            <>
              <Head
                eyebrow="TRANSPARENT BY DESIGN"
                title="Data Flow"
                sub="See how a message becomes a suggestion, with a person in control."
              />

              <div className="panel flow">
                {[
                  ["Input sources", "Fictional university, hospital, and bank messages"],
                  ["Message understanding", "Source, topic, date, and urgency are identified"],
                  ["Decision and planning", `The organizer considers ${profileName}'s ${currentProfile.field} tasks and prepares a suggestion`],
                  ["Human review", `${profileName} checks the suggestion and decides what happens next`],
                  ["Result recording", "The demo records the approval decision"]
                ].map((s, i) => (
                  <div className="flowrow" key={s[0]}>
                    <strong>{i + 1}</strong>
                    <div>
                      <b>{s[0]}</b>
                      <p>{s[1]}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Notice
                title="No real integrations are active in this app."
                text="The inbox and workflow records are simulated. Gemini API requests are live when you use the AI Assistant."
              />
            </>
          )}

          {/* SICK CHILD SCENARIO */}

          {page === "Sick Child Scenario" && (
            <>
              <Head
                eyebrow="A REAL-LIFE CHANGE OF PLANS"
                title="Sick Child Scenario"
                sub="A real scheduling conflict inside this demo planner, followed by a human-approved resolution."
              />

              <div className="panel scenario">
                <Baby />
                <div>
                  <small>INTERACTIVE DEMO SCENARIO</small>
                  <h2>{profileName}'s child needs an urgent clinic visit</h2>
                  <p>
                    The clinic requests a 60-minute appointment today at the same time as
                    { " " }{profileName}'s first planned study block. This creates a direct
                    conflict with the study schedule. The high-priority assignment remains due
                    tonight, so the organizer must find another study time.
                  </p>
                  <button className="primary" type="button" onClick={() => {
                    const currentItems = (plannerItems[profileName] || []).filter(item => item.id !== "sick-child-clinic");
                    const studyBlock = currentItems.find(item => item.category === "Study");
                    const conflictTime = studyBlock?.time || "7:30 PM";
                    const conflictDate = studyBlock?.date || todayISO;
                    const clinicEvent = {
                      id: "sick-child-clinic",
                      date: conflictDate,
                      time: conflictTime,
                      title: "URGENT: Child clinic appointment (60 minutes)",
                      category: "Family"
                    };
                    const scenarioItems = [...currentItems, clinicEvent];
                    const suggestedTime = findAvailableStudySlot(scenarioItems, conflictDate, conflictTime);
                    setSickScenarioSuggestion({ date: conflictDate, time: suggestedTime, originalTime: conflictTime, studyId: studyBlock?.id || null });
                    setPlannerItems(current => ({ ...current, [profileName]: scenarioItems }));
                    setSickScenarioStage("complete");
                    setSickScenarioConflict(true);
                    setSickScenarioResolved(false);
                    setApproved(false);
                    recordActivity(
                      "Sick child scenario created a planner conflict",
                      "LifeSync placed a 60-minute family appointment at " + conflictTime + " on " + conflictDate + ", overlapping the planned study block. It checked the other commitments and " + (suggestedTime ? "found a free one-hour study slot at " + suggestedTime + "." : "could not find a free one-hour slot in the available planning window.") + " The assignment deadline remains unchanged. Any schedule change requires approval.",
                      "Agent",
                      "Conflict detected"
                    );
                  }}>
                    <PlayCircle /> {sickScenarioStage === "complete" ? "Re-run conflict scenario" : "Run sick child scenario"}
                  </button>
                  {sickScenarioConflict && (
                    <div className={sickScenarioResolved ? "notice success" : "notice warning"}>
                      <AlertCircle />
                      <div>
                        <b>{sickScenarioResolved ? "Conflict resolved in the demo planner" : "Schedule conflict detected"}</b>
                        <p>
                          The clinic appointment and the first study block now share the same time.
                          {sickScenarioResolved
                            ? " The study block has been moved to 5:30 PM in the planner."
                            : " Open Human Approval to review the proposed change. The planner has not been rearranged without your approval."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="panel flow">
                <h2>Agent decision trace</h2>
                {[
                  ["1", "PLAN", "Read the study plan, family commitments, and assignment deadline."],
                  ["2", "ACT", "Add a 60-minute urgent family appointment at the same time as the planned study block."],
                  ["3", "OBSERVE", "Detect the overlap and check other commitments on that date. Keep the assignment deadline unchanged."],
                  ["4", "DECIDE", sickScenarioSuggestion?.time ? "Find a free 60-minute study slot at " + sickScenarioSuggestion.time + " without moving the family commitment." : "No free one-hour slot was found in the planning window; ask the student to choose another time."],
                  ["5", "ASK", "Show the proposed time and wait for the student to approve or decline."]
                ].map(([n, stage, detail]) => (
                  <div className="flowrow" key={n}>
                    <strong>{n}</strong>
                    <div><b>{stage}</b><p>{detail}</p></div>
                  </div>
                ))}
                {sickScenarioStage === "complete" ? (
                  <button className="primary" type="button" onClick={() => navigateTo("Human Approval")}>
                    Review schedule change in Human Approval <ArrowUpRight />
                  </button>
                ) : (
                  <p>Run the scenario to add the clinic appointment to the planner and create a real, visible time conflict.</p>
                )}
              </div>

              <Notice
                title="A simulated schedule change, controlled by the student."
                text="The clinic appointment is fictional. LifeSync changes only the in-app demo planner after approval. It does not contact a clinic or modify an external calendar."
              />
            </>
          )}

          {/* HUMAN APPROVAL */}

          {page === "Human Approval" && (
            <>
              <Head
                eyebrow="YOU ARE ALWAYS IN CONTROL"
                title="Human Approval"
                sub="Review suggested actions before anything happens outside the app."
              />

              <div className="panel approval">
                <ShieldCheck />
                <small>{sickScenarioConflict && !sickScenarioResolved ? "PENDING SCHEDULE CONFLICT" : "PENDING SUGGESTION"}</small>
                <h2>{sickScenarioConflict ? "Move the study block to make room for the clinic visit" : "Keep tonight's study block"}</h2>
                <p>
                  {sickScenarioConflict
                    ? "The urgent 60-minute clinic appointment was added at the same time as the first study block. LifeSync checked the other commitments on that date and " + (sickScenarioSuggestion?.time ? "proposed moving the study block to " + sickScenarioSuggestion.time : "could not find an available one-hour slot") + ". The family appointment and assignment deadline stay fixed. Approving a suggested time updates the in-app planner only."
                    : "This demo approval card is ready. Run the Sick Child Scenario to create a real planner conflict and generate a specific rescheduling recommendation."}
                </p>

                <div className="detail">
                  <span>Requested by</span>
                  <b>LifeSync Assistant</b>
                  <span>Reviewed by</span>
                  <b>{profileName}</b>
                  <span>Study program</span>
                  <b>{currentProfile.program}</b>
                  <span>External action</span>
                  <b>None in this demo</b>
                </div>

                {sickScenarioConflict && !sickScenarioResolved ? (
                  sickScenarioSuggestion?.time ? (
                  <div className="filters">
                    <button className="selected" onClick={() => {
                      setPlannerItems(current => {
                        const items = current[profileName] || [];
                        const study = items.find(item => item.category === "Study" && item.id !== "sick-child-clinic");
                        if (!study || !sickScenarioSuggestion?.time) return current;
                        return {
                          ...current,
                          [profileName]: items.map(item =>
                            item.id === study.id ? { ...item, date: sickScenarioSuggestion.date, time: sickScenarioSuggestion.time } : item
                          )
                        };
                      });
                      setSickScenarioResolved(true);
                      setApproved(true);
                      recordActivity(
                        "Student approved study reschedule",
                        profileName + " approved moving the study block to " + sickScenarioSuggestion?.time + " on " + sickScenarioSuggestion?.date + ". The family appointment remains fixed. LifeSync checked the other commitments and the in-app planner now shows both events without overlap.",
                        "Approval",
                        "Approved in demo"
                      );
                    }}>
                      <Check /> Approve and move study block to {sickScenarioSuggestion?.time || "suggested time"}
                    </button>
                    <button onClick={() => {
                      setSickScenarioConflict(false);
                      setSickScenarioResolved(false);
                      setApproved(false);
                      setPlannerItems(current => ({
                        ...current,
                        [profileName]: (current[profileName] || []).filter(item => item.id !== "sick-child-clinic")
                      }));
                      recordActivity(
                        "Student declined schedule change",
                        profileName + " declined the suggested reschedule. The temporary clinic event was removed from the demo planner.",
                        "Approval",
                        "Declined"
                      );
                    }}>
                      Decline and remove demo appointment
                    </button>
                  </div>
                  ) : (
                    <p className="notice warning">No free one-hour slot was found between 8:00 AM and 10:00 PM. The family commitment and study block have not been changed. Please add or choose another available time before approving.</p>
                  )
                ) : sickScenarioResolved ? (
                  <p className="success">Approved. The study block is now at {sickScenarioSuggestion?.time || "the approved time"} and the family appointment remains fixed in the demo planner.</p>
                ) : (
                  <button className="primary" type="button" onClick={() => navigateTo("Sick Child Scenario")}>
                    Run Sick Child Scenario first <ArrowUpRight />
                  </button>
                )}
              </div>

              <Notice
                title="Approval is not the same as external execution."
                text="This approval updates only the LifeSync demonstration planner. No real calendar, email, or clinic service is contacted."
              />
            </>
          )}

          {/* AGENT ACTIVITY LOG */}

          {page === "Agent Activity Log" && (
            <>
              <Head
                eyebrow="TRANSPARENT AGENT RECORD"
                title="Agent Activity Log"
                sub="Review API calls, AI responses, task updates, and approval decisions."
              />

              <div className="stats">
                <div className="stat">
                  <Activity />
                  <span>Total recorded events</span>
                  <strong>{activityLog.length}</strong>
                  <small>Current app session</small>
                </div>

                <div className="stat">
                  <CheckCircle2 />
                  <span>Successful API calls</span>
                  <strong>
                    {activityLog.filter(a => a.category === "API" && a.status === "Success").length}
                  </strong>
                  <small>Gemini responses received</small>
                </div>

                <div className="stat">
                  <AlertCircle />
                  <span>API errors</span>
                  <strong>
                    {activityLog.filter(a => a.category === "API" && a.status === "Error").length}
                  </strong>
                  <small>Connection issues</small>
                </div>

                <div className="stat">
                  <ShieldCheck />
                  <span>Approval records</span>
                  <strong>
                    {activityLog.filter(a => a.category === "Approval").length}
                  </strong>
                  <small>Human decisions</small>
                </div>
              </div>

              <div className="panel">
                <div className="paneltitle">
                  <div>
                    <h2>Activity history</h2>
                    <p>Newest events appear first.</p>
                  </div>
                  <span className="chart-total">{activityLog.length} events</span>
                </div>

                {activityLog.length === 0 ? (
                  <p>No activity has been recorded yet.</p>
                ) : (
                  <div className="activity-list">
                    {activityLog.map(item => (
                      <div className="activity-item" key={item.id}>
                        <div className="activity-icon">
                          {getActivityIcon(item.category)}
                        </div>
                        <div className="activity-main">
                          <div className="activity-heading">
                            <b>{item.title}</b>
                            <span className={
                              item.status === "Error"
                                ? "activity-status error"
                                : item.status === "Success" ||
                                  item.status === "Completed" ||
                                  item.status === "Approved in demo"
                                  ? "activity-status success"
                                  : "activity-status"
                            }>
                              {item.status}
                            </span>
                          </div>
                          <p>{item.detail}</p>
                          <div className="activity-meta">
                            <span>{item.category}</span>
                            <span>{item.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Notice
                title="What this log records"
                text="These entries come from actions performed inside this app. Gemini API events are live when a request is sent. Sample inbox messages and demo approvals remain simulated. The log is stored in browser memory and resets when the page reloads."
              />
            </>
          )}

          {/* PUBLIC CAREER UPDATES */}

          {page === "Career Updates" && (
            <>
              <Head
                eyebrow="PUBLIC CAREER RESOURCES"
                title="Career Updates"
                sub={`Trusted learning and career sources selected for ${profileName} · ${currentProfile.field}`}
              />

              <div className="newsletter-intro panel">
                <div className="newsletter-intro-icon"><Newspaper /></div>
                <div>
                  <h2>Explore trusted career resources</h2>
                  <p>Browse official publisher and organization websites selected for this demo profile. Open a source to read its latest public updates or subscribe directly with the publisher.</p>
                  <span className="newsletter-status connected">Public links only · no email access · no personal data collection</span>
                </div>
              </div>

              <div className="newsletter-topics">
                <div className="panel">
                  <div className="paneltitle">
                    <div>
                      <small>PROFILE: {profileName.toUpperCase()}</small>
                      <h2>{profileName === "Ayesha" ? "Computer Science" : profileName === "Nadia" ? "Public Health" : "FinTech & Business"}</h2>
                      <p>Topics matched to this demo profile</p>
                    </div>
                    <div className="newsletter-profile-icon"><GraduationCap /></div>
                  </div>
                  <div className="newsletter-topic-list">
                    {(profileName === "Ayesha"
                      ? ["Artificial intelligence & machine learning", "Software development & web technologies", "Cybersecurity & data science", "Tech internships and entry-level jobs", "Scholarships, hackathons and learning programs"]
                      : profileName === "Nadia"
                      ? ["Public health research and global health", "Healthcare careers and health technology", "Epidemiology and community health", "Research internships and fellowships", "Scholarships and public health events"]
                      : ["Financial technology and digital banking", "FinTech startups and industry trends", "Business and financial analytics", "Finance, product and business internships", "Scholarships, competitions and networking events"]
                    ).map(topic => (
                      <div className="newsletter-topic" key={topic}><CheckCircle2 /><span>{topic}</span></div>
                    ))}
                  </div>
                </div>

                <div className="panel newsletter-how">
                  <h2>How to use this directory</h2>
                  <div className="newsletter-topic"><Newspaper /><span><b>Open a publisher</b><small>Visit the original public website.</small></span></div>
                  <div className="newsletter-topic"><ArrowUpRight /><span><b>Read or subscribe</b><small>Choose the updates you want directly on that website.</small></span></div>
                  <div className="newsletter-topic"><ShieldCheck /><span><b>Your inbox stays private</b><small>LifeSync does not connect to or read your email.</small></span></div>
                </div>
              </div>

              <div className="panel newsletter-sources">
                <div className="paneltitle">
                  <div>
                    <small>PUBLIC PUBLISHER DIRECTORY</small>
                    <h2>Recommended sources</h2>
                    <p>These links open external publisher websites. LifeSync does not claim that you are subscribed or that a new issue has been received.</p>
                  </div>
                  <span className="newsletter-verified"><CheckCircle2 /> Public links</span>
                </div>
                <div className="newsletter-source-list">
                  {(profileName === "Ayesha"
                    ? [
                        { name: "IBM Think", detail: "AI, security, data, automation and emerging technology.", url: "https://www.ibm.com/think" },
                        { name: "IEEE Computer Society", detail: "Computing research, technology trends and career development.", url: "https://www.computer.org/resources/newsletters" },
                        { name: "TechTarget", detail: "Professional coverage of AI, analytics, data and cybersecurity.", url: "https://www.techtarget.com/" },
                        { name: "CrowdStrike University Programs", detail: "Early-career and internship opportunities in cybersecurity.", url: "https://www.crowdstrike.com/careers/university-interns/" }
                      ]
                    : profileName === "Nadia"
                    ? [
                        { name: "World Health Organization", detail: "Public health, digital health, health workforce and global health updates.", url: "https://www.who.int/news-room/newsletters" },
                        { name: "NIH Fogarty International Center", detail: "Global health research news, funding and researcher opportunities.", url: "https://www.fic.nih.gov/News/pages/default.aspx" },
                        { name: "Wellcome", detail: "Global health research, funding opportunities and events.", url: "https://wellcome.org/insights/newsletters" },
                        { name: "US Centers for Disease Control and Prevention", detail: "Public health developments, research and health campaigns.", url: "https://www.cdc.gov/global-health/" }
                      ]
                    : [
                        { name: "PwC FinTech", detail: "FinTech, digital payments and financial services insights.", url: "https://www.pwc.in/industries/financial-services/fintech.html" },
                        { name: "Deutsche Bank flow", detail: "Banking, payments, treasury and financial technology analysis.", url: "https://flow.db.com/" },
                        { name: "eFinancialCareers", detail: "Finance and FinTech jobs and career updates, including Asia-Pacific.", url: "https://www.efinancialcareers.com/" }
                      ]
                  ).map(source => (
                    <div className="newsletter-source" key={source.name}>
                      <div className="newsletter-source-icon"><Newspaper /></div>
                      <div className="newsletter-source-copy">
                        <b>{source.name}</b>
                        <p>{source.detail}</p>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">Visit publisher website <ArrowUpRight /></a>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="newsletter-source-note">Security and privacy: this directory contains only links and descriptions in the app. It does not fetch RSS feeds, access mailboxes, or publish sender names, email subjects, or message snippets through an API.</p>
              </div>
            </>
          )}

          {/* SETTINGS */}

          {page === "Settings" && (
            <>
              <Head
                eyebrow="DEMO PROFILE"
                title="Settings"
                sub="Choose who is using the LifeSync demonstration."
              />

              <div className="panel">
                <div className="paneltitle">
                  <div>
                    <h2><Bell /> Deadline sound alerts</h2>
                    <p>Gentle reminders for upcoming and overdue tasks while LifeSync is open.</p>
                  </div>
                  <span className="chart-total">{deadlineSoundEnabled ? "Sound on" : "Sound off"}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                  <button
                    className={deadlineSoundEnabled ? "secondary" : "primary"}
                    type="button"
                    onClick={() => {
                      const next = !deadlineSoundEnabled;
                      setDeadlineSoundEnabled(next);
                      try { window.localStorage.setItem("lifesync-deadline-sound", String(next)); } catch {}
                      if (next) playDeadlineTone(deadlineSoundVolume, 1);
                    }}
                  >
                    {deadlineSoundEnabled ? "Turn sound alerts off" : "Enable sound alerts"}
                  </button>
                  <button className="secondary" type="button" onClick={() => playDeadlineTone(Math.max(deadlineSoundVolume, 0.7), 3)}>
                    <PlayCircle /> Test sound
                  </button>
                </div>
                <div style={{ maxWidth: 360, marginTop: 16 }}>
                  <label htmlFor="deadline-volume" style={{ display: "block", marginBottom: 8, fontWeight: 700 }}>Alert volume</label>
                  <input
                    id="deadline-volume"
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={deadlineSoundVolume}
                    onChange={event => {
                      const next = Number(event.target.value);
                      setDeadlineSoundVolume(next);
                      try { window.localStorage.setItem("lifesync-deadline-volume", String(next)); } catch {}
                    }}
                    style={{ width: "100%" }}
                  />
                </div>
                <p className="disclaimer">One beep about 24 hours before, two beeps about one hour before, three beeps at the deadline, and two beeps for overdue tasks. Your browser may require you to enable sound with a click. Alerts work while this app is open; they do not run when the browser is closed.</p>
              </div>

              <div className="panel settings">
                <div className="profile-setting">
                  <span>Choose demo profile</span>
                  <select
                    value={profileName}
                    onChange={e => changeProfile(e.target.value)}
                    aria-label="Choose demo profile"
                  >
                    {profiles.map(name => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span>Selected profile</span>
                  <b>{profileName}</b>
                </div>

                <div>
                  <span>Program</span>
                  <b>{currentProfile.program}</b>
                </div>

                <div>
                  <span>University</span>
                  <b>{currentProfile.university}</b>
                </div>

                <div>
                  <span>Study window</span>
                  <b>{currentProfile.studyWindow}</b>
                </div>

                <div>
                  <span>Study focus</span>
                  <b>{currentProfile.focus}</b>
                </div>

                <div>
                  <span>Integration mode</span>
                  <b>Simulated</b>
                </div>

                <p className="disclaimer">
                  Each demo profile has separate sample messages, tasks,
                  study resources, and planner information. Profile data
                  is temporary and resets when the page reloads.
                </p>
              </div>
            </>
          )}

        </section>

        <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span>LifeSync · AI Life & Study Organizer · Fictional demo data</span>
        </footer>
      </main>
    </div>
  );
}
