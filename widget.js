(function () {
  const style = document.createElement("style");
  style.innerHTML = `
    .sched-wrap { font-family: -apple-system, BlinkMacSystemFont, sans-serif; padding:10px; max-width:700px; margin:auto; }
    .header { font-size:14px; color:#666; margin-bottom:12px; }

    .session {
      border-radius:14px;
      border:1px solid #e5e5e5;
      margin-bottom:10px;
      overflow:hidden;
      background:#fff;
      cursor:pointer;
      transition:all .2s;
    }

    .session:hover { box-shadow:0 2px 10px rgba(0,0,0,0.05); }

    .top {
      display:flex;
    }

    .time {
      width:120px;
      padding:12px;
      border-right:1px solid #eee;
      font-size:12px;
      color:#333;
    }

    .main {
      flex:1;
      padding:12px;
    }

    .title {
      font-size:14px;
      font-weight:600;
      margin-bottom:3px;
    }

    .sub {
      font-size:12px;
      color:#666;
    }

    .tag {
      display:inline-block;
      font-size:10px;
      padding:2px 8px;
      border-radius:20px;
      margin-bottom:6px;
    }

    .prep { background:#eef3ff; color:#2b5cff; }
    .adv { background:#fff3e6; color:#cc7a00; }
    .skill { background:#e9f9ee; color:#1c7c3a; }
    .act { background:#ffeaea; color:#c0392b; }
    .social { background:#f3f3f3; color:#555; }

    .body {
      display:none;
      padding:10px 14px;
      border-top:1px solid #eee;
      font-size:13px;
      line-height:1.5;
    }

    .session.open .body { display:block; }

    .item {
      margin-bottom:6px;
      padding-left:10px;
      border-left:2px solid #ddd;
    }

    .ask {
      background:#eef3ff;
      padding:8px;
      border-radius:8px;
      margin-top:8px;
      font-size:12px;
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.className = "sched-wrap";
  document.body.appendChild(container);

  container.innerHTML += `<div class="header">March 26, 2026 — Tap sessions as you go.</div>`;

  const sessions = [
    {
      time: "10:00 – 11:00 AM",
      tag: "prep",
      tagText: "Opening",
      title: "Welcome & Orientation",
      sub: "CRISP, Michael Collins, Mayor Emily Jabbo",
      body: [
        "CRISP = Congressional Research Institute for Social Work & Policy.",
        "Michael Collins: Chief of Staff to John Lewis (21 yrs), MSW Boston College.",
        "Theme: Your Voice Is Your Vote.",
        "Be ready: name, school, home state, why you're here."
      ]
    },
    {
      time: "11:00 – 12:00 PM",
      tag: "prep",
      tagText: "Orientation",
      title: "Student Advocacy Day Kickoff",
      sub: "CRISP Inc",
      body: [
        "Sets logistics for the entire day.",
        "You'll be grouped with students from other schools.",
        "Confirm offices + staffer names."
      ]
    },
    {
      time: "12:00 – 12:45 PM",
      tag: "adv",
      tagText: "Advocacy",
      title: "Advocacy That Empowers People & Confronts Systems",
      sub: "Ja'Bree Harris",
      body: [
        "Advocacy is a core ethical obligation in social work.",
        "Charity = helping individuals.",
        "Advocacy = changing systems.",
        "Think: who is left out?"
      ]
    },
    {
      time: "12:45 – 1:15 PM",
      tag: "prep",
      tagText: "Briefing",
      title: "Legislative Briefing",
      sub: "Destanie Newell",
      body: [
        "Direct prep for Hill visits.",
        "Focus: DOE reclassification issue.",
        "Write down bill numbers + wording."
      ],
      ask: "Will [Member] oppose DOE reclassification before July 2026?"
    },
    {
      time: "1:15 – 1:45 PM",
      tag: "skill",
      tagText: "Training",
      title: "NASW Advocacy Training",
      sub: "National Association of Social Workers",
      body: [
        "How to structure your meeting.",
        "Intro → story → ask → close.",
        "Practice 2-minute personal story.",
        "Key topics: Medicaid, Medicare, Compact."
      ],
      ask: "Name → Why SW → Impact → Ask"
    },
    {
      time: "1:45 – 2:00 PM",
      tag: "prep",
      tagText: "Logistics",
      title: "Transition to Capitol Hill",
      sub: "Group departure",
      body: [
        "Bring ID.",
        "Stay with your group.",
        "Know building (Cannon, Rayburn, Dirksen, etc.).",
        "Mentally review your ask."
      ]
    },
    {
      time: "2:00 – 5:00 PM",
      tag: "act",
      tagText: "Hill Visits",
      title: "Student Legislative Visits",
      sub: "Main advocacy action",
      body: [
        "You meet staffers — this is normal.",
        "Structure: intro → story → ask → listen → close.",
        "Write down names + commitments.",
        "Stay calm if challenged."
      ],
      ask: "Will the member oppose DOE reclassification and support restoring designation?"
    },
    {
      time: "5:00 – 7:00 PM",
      tag: "social",
      tagText: "Reception",
      title: "CRISP Awards Reception",
      sub: "Networking + awards",
      body: [
        "Major networking opportunity.",
        "Meet professionals + officials.",
        "Awards across multiple categories.",
        "Bring business cards or exchange contacts.",
        "Stay business professional."
      ]
    }
  ];

  sessions.forEach(s => {
    const el = document.createElement("div");
    el.className = "session";

    el.innerHTML = `
      <div class="top">
        <div class="time">${s.time}</div>
        <div class="main">
          <div class="tag ${s.tag}">${s.tagText}</div>
          <div class="title">${s.title}</div>
          <div class="sub">${s.sub}</div>
        </div>
      </div>
      <div class="body">
        ${s.body.map(i => `<div class="item">${i}</div>`).join("")}
        ${s.ask ? `<div class="ask"><strong>Key Ask:</strong> ${s.ask}</div>` : ""}
      </div>
    `;

    el.onclick = () => el.classList.toggle("open");
    container.appendChild(el);
  });
})();
