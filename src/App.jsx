import React, { useState } from "react";
import {
  LayoutDashboard, Inbox, ListTodo, CalendarDays, BookOpen,
  Sparkles, Settings, Bell, Plus, Check, GraduationCap,
  HeartPulse, Landmark, ShieldCheck, Bot, GitBranch, Baby,
  Send, Menu, X, ArrowUpRight, Search
} from "lucide-react";

const initialMessages = [
  {
    id: 1,
    from: "Lakeside University",
    type: "University",
    subject: "CS101: Unit 3 assignment reminder",
    body: "Your Loops, Functions and Input Validation assignment is due Sunday, December 6 at 11:59 PM ET. Review the rubric before submitting.",
    time: "9:15 AM",
    unread: true
  },
  {
    id: 2,
    from: "Green Valley Children's Clinic",
    type: "Hospital",
    subject: "Appointment confirmation",
    body: "A routine pediatric appointment for your child is confirmed for tomorrow at 10:30 AM. Please bring the health card.",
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
];

const seedTasks = [
  {
    id: 1,
    title: "Complete CS101 Unit 3 assignment",
    course: "Computer Science",
    due: "Dec 6 · 11:59 PM",
    priority: "High",
    done: false
  },
  {
    id: 2,
    title: "Review loops and functions",
    course: "CS101",
    due: "Today · 7:30 PM",
    priority: "Medium",
    done: false
  },
  {
    id: 3,
    title: "Prepare questions for tutor session",
    course: "Learning",
    due: "Tomorrow",
    priority: "Low",
    done: true
  },
  {
    id: 4,
    title: "Confirm child's clinic appointment",
    course: "Family",
    due: "Tomorrow · 10:30 AM",
    priority: "Medium",
    done: false
  }
];

const nav = [
  ["Dashboard", LayoutDashboard],
  ["Smart Inbox", Inbox],
  ["Task Manager", ListTodo],
  ["Daily Planner", CalendarDays],
  ["Study Resources", BookOpen],
  ["AI Assistant", Sparkles],
  ["Demo Agent", Bot],
  ["Data Flow", GitBranch],
  ["Sick Child Scenario", Baby],
  ["Human Approval", ShieldCheck]
];

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [mobile, setMobile] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [tasks, setTasks] = useState(seedTasks);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [newTask, setNewTask] = useState("");
  const [chat, setChat] = useState("");
  const [chatLog, setChatLog] = useState([
    {
      role: "assistant",
      text: "Hi Ayesha! I can help break an assignment into smaller steps, organize your day, or think through competing priorities. What would you like help with?"
    }
  ]);
  const [approved, setApproved] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [apiStatus, setApiStatus] = useState("Ready to connect");

  const done = tasks.filter(t => t.done).length;
  const unread = messages.filter(m => m.unread).length;

  const workloadCategories = [
    {
      name: "Study",
      count: tasks.filter(
        t => !t.done && !["family", "work", "personal"].includes((t.course || "").toLowerCase())
      ).length,
      color: "#8274D6"
    },
    {
      name: "Family",
      count: tasks.filter(
        t => !t.done && (t.course || "").toLowerCase() === "family"
      ).length,
      color: "#65B9AD"
    },
    {
      name: "Work",
      count: tasks.filter(
        t => !t.done && (t.course || "").toLowerCase() === "work"
      ).length,
      color: "#E7B66B"
    },
    {
      name: "Personal",
      count: tasks.filter(
        t => !t.done && (t.course || "").toLowerCase() === "personal"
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
        workloadOffset += (item.count / workloadTotal) * 100;
        return `${item.color} ${start}% ${workloadOffset}%`;
      }).join(", ")
    : "#E9E7F2 0% 100%";

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      {
        id: Date.now(),
        title: newTask.trim(),
        course: "Personal",
        due: "Not scheduled",
        priority: "Medium",
        done: false
      },
      ...tasks
    ]);

    setNewTask("");
  };

  const sendChat = async () => {
    const message = chat.trim();

    if (!message || isThinking) return;

    const nextLog = [
      ...chatLog,
      { role: "user", text: message }
    ];

    setChatLog(nextLog);
    setChat("");
    setIsThinking(true);
    setApiStatus("Connecting to Gemini...");

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: nextLog.slice(-10),
          tasks: tasks.map(({ title, course, due, done, priority }) => ({
            title,
            course,
            due,
            done,
            priority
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
          response.status +
          "): " +
          responseText.slice(0, 220)
        );
      }

      if (!response.ok) {
        throw new Error(data.error || "Gemini request failed.");
      }

      if (!data.reply) {
        throw new Error("Gemini returned an empty response.");
      }

      setChatLog(current => [
        ...current,
        { role: "assistant", text: data.reply }
      ]);

      setApiStatus("Live Gemini API connected");
    } catch (error) {
      setChatLog(current => [
        ...current,
        {
          role: "assistant",
          text: "I couldn't connect to Gemini. " +
            (error.message || "Please check the API key and try again.")
        }
      ]);

      setApiStatus("Connection issue");
    } finally {
      setIsThinking(false);
    }
  };

  const filtered = messages.filter(
    m =>
      (filter === "All" || m.type === filter) &&
      (m.subject + m.from + m.body)
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  const Head = ({ eyebrow, title, sub }) => (
    <div className="pagehead">
      <small>{eyebrow}</small>
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  );

  return (
    <div className="shell">
      <aside className={mobile ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="logo"><Sparkles /></div>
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

        <div className="profile">
          <div className="avatar">AR</div>
          <div>
            <b>Ayesha Rahman</b>
            <small>Online student · Mom</small>
          </div>
        </div>

        <small className="navlabel">WORKSPACE</small>

        {nav.slice(0, 6).map(([n, I]) => (
          <button
            key={n}
            className={page === n ? "nav active" : "nav"}
            onClick={() => {
              setPage(n);
              setMobile(false);
            }}
          >
            <I />
            <span>{n}</span>
            {n === "Smart Inbox" && <em>{unread}</em>}
          </button>
        ))}

        <small className="navlabel">DEMO & TRUST</small>

        {nav.slice(6).map(([n, I]) => (
          <button
            key={n}
            className={page === n ? "nav active" : "nav"}
            onClick={() => {
              setPage(n);
              setMobile(false);
            }}
          >
            <I />
            <span>{n}</span>
          </button>
        ))}

        <div className="sidebottom">
          <button className="nav" onClick={() => setPage("Settings")}>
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
        <div
          className="scrim"
          onClick={() => setMobile(false)}
        />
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

          <div className="righthead">
            Sunday, December 6, 2026
            <Bell />
            <div className="avatar small">AR</div>
          </div>
        </header>

        <section className="content">

          {/* DASHBOARD */}
          {page === "Dashboard" && (
            <>
              <div className="welcome">
                <div>
                  <small>YOUR PERSONAL WORKSPACE</small>
                  <h1>Welcome back, Ayesha <i>✦</i></h1>
                  <p>Let's make today a little more manageable.</p>
                </div>

                <button
                  className="primary"
                  onClick={() => setPage("Daily Planner")}
                >
                  <Plus /> Plan my day
                </button>
              </div>

              <div className="quote">
                <b>✦ &nbsp; A little progress is still progress.</b>
                <p>Focus on what matters today. The rest can wait.</p>
              </div>

              <div className="stats">
                {[
                  [ListTodo, "Open tasks", tasks.length - done, "Across study & home"],
                  [CalendarDays, "Study blocks", "3", "Planned for today"],
                  [Inbox, "Unread messages", unread, "From your inbox"],
                  [ShieldCheck, "Pending approval", approved ? "0" : "1", "You stay in control"]
                ].map(([I, l, v, n]) => (
                  <div className="stat" key={l}>
                    <I />
                    <span>{l}</span>
                    <strong>{v}</strong>
                    <small>{n}</small>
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
                    <button
                      className="link"
                      onClick={() => setPage("Task Manager")}
                    >
                      View all ↗
                    </button>
                  </div>

                  {tasks.filter(t => !t.done).slice(0, 3).map(t => (
                    <div className="task" key={t.id}>
                      <button
                        className="check"
                        aria-label={`Mark ${t.title} complete`}
                        onClick={() =>
                          setTasks(tasks.map(x =>
                            x.id === t.id ? { ...x, done: true } : x
                          ))
                        }
                      />
                      <div>
                        <b>{t.title}</b>
                        <small>{t.course} · {t.due}</small>
                      </div>
                      <label>{t.priority}</label>
                    </div>
                  ))}
                </div>

                <div className="panel">
                  <div className="paneltitle">
                    <div>
                      <h2>Coming up</h2>
                      <p>A gentle look ahead</p>
                    </div>
                    <CalendarDays />
                  </div>

                  {[
                    ["06", "DEC", "CS101 Unit 3 assignment", "11:59 PM · University"],
                    ["07", "DEC", "Child's clinic appointment", "10:30 AM · Family"],
                    ["08", "DEC", "Review weekly study plan", "7:30 PM · Personal"]
                  ].map(e => (
                    <div className="event" key={e[0]}>
                      <strong>
                        {e[0]}
                        <small>{e[1]}</small>
                      </strong>
                      <div>
                        <b>{e[2]}</b>
                        <small>{e[3]}</small>
                      </div>
                    </div>
                  ))}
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
                      style={{
                        background: `conic-gradient(${workloadGradient})`
                      }}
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
                        <span
                          className="legend-dot"
                          style={{ background: item.color }}
                        />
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
                  Based on unfinished tasks in your Task Manager.
                  Complete or add tasks to update this chart.
                </p>
              </div>

              <div className="panel assistant-promo">
                <Sparkles />
                <div>
                  <b>Need help balancing everything?</b>
                  <p>Your assistant can help break big tasks into manageable steps.</p>
                </div>
                <button
                  className="secondary"
                  onClick={() => setPage("AI Assistant")}
                >
                  Talk to assistant ↗
                </button>
              </div>
            </>
          )}

          {/* SMART INBOX */}
          {page === "Smart Inbox" && (
            <>
              <Head
                eyebrow="ALL YOUR IMPORTANT UPDATES"
                title="Smart Inbox"
                sub="Messages gathered in one calm, organized place."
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
                  <div className="message" key={m.id}>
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

                      <h3>{m.subject}</h3>
                      <p>{m.body}</p>

                      <div className="msgfoot">
                        {m.type}
                        {m.unread && (
                          <button
                            onClick={() =>
                              setMessages(messages.map(x =>
                                x.id === m.id
                                  ? { ...x, unread: false }
                                  : x
                              ))
                            }
                          >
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
                No external accounts are connected.
              </p>
            </>
          )}

          {/* TASK MANAGER */}
          {page === "Task Manager" && (
            <>
              <Head
                eyebrow="ONE STEP AT A TIME"
                title="Task Manager"
                sub="Keep study, family, and personal tasks together."
              />

              <div className="add">
                <input
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addTask()}
                  placeholder="Add a task you want to remember..."
                />

                <button className="primary" onClick={addTask}>
                  <Plus /> Add task
                </button>
              </div>

              <div className="progressline">
                {done} of {tasks.length} completed
                <progress value={done} max={tasks.length} />
              </div>

              <div className="panel">
                {tasks.map(t => (
                  <div className="task" key={t.id}>
                    <button
                      className={t.done ? "check checked" : "check"}
                      aria-label={
                        t.done
                          ? `Mark ${t.title} incomplete`
                          : `Mark ${t.title} complete`
                      }
                      onClick={() =>
                        setTasks(tasks.map(x =>
                          x.id === t.id
                            ? { ...x, done: !x.done }
                            : x
                        ))
                      }
                    >
                      {t.done && <Check />}
                    </button>

                    <div>
                      <b className={t.done ? "strike" : ""}>
                        {t.title}
                      </b>
                      <small>{t.course} · {t.due}</small>
                    </div>

                    <label>{t.priority}</label>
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
                sub="A flexible outline that leaves room for life."
              />

              <div className="quote">
                Suggested study window: <b>7:30–9:30 PM ET</b>.
                Adjust it whenever family needs change.
              </div>

              <div className="panel timeline">
                {[
                  ["7:30 AM", "Family morning routine", "Family"],
                  ["9:00 AM", "Home and personal tasks", "Personal"],
                  ["1:00 PM", "Rest and family time", "Break"],
                  ["7:30 PM", "CS101 focused study block", "Study"],
                  ["8:15 PM", "Practice loops and functions", "Study"],
                  ["9:00 PM", "Review and prepare tomorrow", "Personal"]
                ].map(e => (
                  <div className="event" key={e[0]}>
                    <strong>{e[0]}</strong>
                    <div>
                      <b>{e[1]}</b>
                      <small>{e[2]}</small>
                    </div>
                  </div>
                ))}
              </div>

              <p className="disclaimer">
                Illustrative schedule · Times are demo suggestions,
                not calendar events.
              </p>
            </>
          )}

          {/* STUDY RESOURCES */}
          {page === "Study Resources" && (
            <>
              <Head
                eyebrow="LEARN AT YOUR OWN PACE"
                title="Study Resources"
                sub="Short, practical materials for your current learning goals."
              />

              <div className="resourcegrid">
                {[
                  [
                    "Loops and Functions: Quick Guide",
                    "CS101 · 12 min read",
                    "A refresher on iteration, parameters, and return values."
                  ],
                  [
                    "Input Validation Checklist",
                    "Programming · 8 min read",
                    "Common validation patterns and edge cases to test."
                  ],
                  [
                    "Study in Small Blocks",
                    "Wellbeing · 5 min read",
                    "A practical guide to focused study around family routines."
                  ]
                ].map(r => (
                  <div className="panel resource" key={r[0]}>
                    <BookOpen />
                    <small>STUDY GUIDE</small>
                    <h3>{r[0]}</h3>
                    <label>{r[1]}</label>
                    <p>{r[2]}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* AI ASSISTANT */}
          {page === "AI Assistant" && (
            <>
              <Head
                eyebrow="A SUPPORTIVE PLANNING PARTNER"
                title="AI Assistant"
                sub="Think through priorities and turn big tasks into smaller steps."
              />

              <div className="panel chat">
                <div className="chathead">
                  <Sparkles />
                  <div>
                    <b>LifeSync Assistant</b>
                    <small>{apiStatus}</small>
                  </div>
                </div>

                <div className="chatlog">
                  {chatLog.map((m, i) => (
                    <div className={"bubble " + m.role} key={i}>
                      {m.text}
                    </div>
                  ))}

                  {isThinking && (
                    <div className="bubble assistant">Thinking...</div>
                  )}
                </div>

                <div className="compose">
                  <input
                    value={chat}
                    onChange={e => setChat(e.target.value)}
                    onKeyDown={e =>
                      e.key === "Enter" && !isThinking && sendChat()
                    }
                    placeholder="Ask about your tasks or study plan..."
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
                  Gemini AI responses are generated live. Your task list is sent
                  with your question to help personalize planning advice.
                  No calendar, email, or other external action is taken.
                </p>
              </div>
            </>
          )}

          {/* DEMO AGENT */}
          {page === "Demo Agent" && (
            <>
              <Head
                eyebrow="HOW THE AGENT WORKS"
                title="Demo Agent"
                sub="A transparent walkthrough of the organizer's decision process."
              />

              <div className="four">
                {[
                  ["01", "Receive", "A sample university, clinic, or bank message arrives."],
                  ["02", "Understand", "Identify the source, topic, date, and possible urgency."],
                  ["03", "Suggest", "Propose a task or schedule update for Ayesha to review."],
                  ["04", "Ask permission", "Any external action waits for Ayesha's approval."]
                ].map(s => (
                  <div className="panel step" key={s[0]}>
                    <small>{s[0]}</small>
                    <h3>{s[1]}</h3>
                    <p>{s[2]}</p>
                  </div>
                ))}
              </div>

              <Notice
                title="Human oversight is always part of the flow."
                text="The demo shows suggestions only. It does not send messages, change real calendars, or contact institutions."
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
                  ["Organizer records", "A suggested task or schedule item is prepared"],
                  ["Human review", "Ayesha checks the suggestion and decides what happens next"]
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
                title="No real integrations are active."
                text="All sources and records are simulated for this demonstration. No personal data is transmitted."
              />
            </>
          )}

          {/* SICK CHILD SCENARIO */}
          {page === "Sick Child Scenario" && (
            <>
              <Head
                eyebrow="A REAL-LIFE CHANGE OF PLANS"
                title="Sick Child Scenario"
                sub="How the organizer can help when family needs come first."
              />

              <div className="panel scenario">
                <Baby />
                <div>
                  <small>DEMO SCENARIO</small>
                  <h2>Ayesha's child is unwell</h2>
                  <p>
                    A family health need changes Ayesha's planned evening study block.
                  </p>
                </div>
              </div>

              <div className="panel flow">
                {[
                  "Recognize the new family priority from a sample clinic message.",
                  "Suggest moving the study block instead of treating the plan as fixed.",
                  "Keep the assignment deadline visible so Ayesha can make an informed choice.",
                  "Ask Ayesha before changing any connected calendar or sending a message."
                ].map((s, i) => (
                  <div className="flowrow" key={i}>
                    <strong>{i + 1}</strong>
                    <p>{s}</p>
                  </div>
                ))}
              </div>

              <Notice
                title="Support, not pressure."
                text="The organizer should adapt to changing circumstances without making medical decisions."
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
                <small>PENDING SUGGESTION</small>
                <h2>Move the evening study block</h2>
                <p>
                  Suggested change: move today's 7:30 PM CS101 study block
                  to tomorrow evening because of the family appointment scenario.
                </p>

                <div className="detail">
                  <span>Requested by</span>
                  <b>LifeSync Assistant</b>
                  <span>Impact</span>
                  <b>Study schedule only</b>
                  <span>External action</span>
                  <b>None in this demo</b>
                </div>

                {!approved ? (
                  <button
                    className="primary"
                    onClick={() => setApproved(true)}
                  >
                    <Check /> Approve demo suggestion
                  </button>
                ) : (
                  <p className="success">
                    ✓ Approved in this demo. No real calendar was changed.
                  </p>
                )}
              </div>

              <Notice
                title="Approval is not the same as execution."
                text="Real external actions would require a connected integration and a separate confirmed action."
              />
            </>
          )}

          {/* SETTINGS */}
          {page === "Settings" && (
            <>
              <Head
                eyebrow="DEMO PROFILE"
                title="Settings"
                sub="Application information and sample profile."
              />

              <div className="panel settings">
                {[
                  ["Name", "Ayesha Rahman"],
                  ["Program", "Online BSc Computer Science"],
                  ["University", "Lakeside University Online"],
                  ["Study window", "7:30–9:30 PM ET"],
                  ["Integration mode", "Simulated"]
                ].map(x => (
                  <div key={x[0]}>
                    <span>{x[0]}</span>
                    <b>{x[1]}</b>
                  </div>
                ))}
              </div>
            </>
          )}

        </section>

        <footer>
          LifeSync · AI Life & Study Organizer · Fictional demo data
        </footer>
      </main>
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
