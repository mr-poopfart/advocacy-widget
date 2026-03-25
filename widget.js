(function () {

  const root = document.createElement("div");

  root.innerHTML = `
    <style>
      .session { border:1px solid #ddd; border-radius:12px; margin-bottom:10px; overflow:hidden; font-family:sans-serif; }
      .top { display:flex; padding:10px; cursor:pointer; background:#fff; }
      .time { width:110px; font-size:12px; }
      .main { flex:1; }
      .title { font-weight:600; font-size:14px; }
      .sub { font-size:12px; color:#666; }
      .body { display:none; padding:10px; border-top:1px solid #eee; font-size:13px; }
      .session.open .body { display:block; }
    </style>
  `;

  const data = [
    {
      time: "10:00 – 11:00",
      title: "Welcome & Orientation",
      sub: "CRISP, Michael Collins",
      body: "Theme: Your Voice Is Your Vote. Be ready to introduce yourself."
    },
    {
      time: "11:00 – 12:00",
      title: "Kickoff",
      sub: "CRISP Inc",
      body: "Logistics, groups, congressional visits."
    },
    {
      time: "2:00 – 5:00",
      title: "Hill Visits",
      sub: "Main Action",
      body: "Intro → story → ask → close. Staffers matter."
    }
  ];

  data.forEach(item => {
    const el = document.createElement("div");
    el.className = "session";

    el.innerHTML = `
      <div class="top">
        <div class="time">${item.time}</div>
        <div class="main">
          <div class="title">${item.title}</div>
          <div class="sub">${item.sub}</div>
        </div>
      </div>
      <div class="body">${item.body}</div>
    `;

    el.onclick = () => el.classList.toggle("open");
    root.appendChild(el);
  });

  document.body.innerHTML = "";
  document.body.appendChild(root);

})();
