export const demoJson = `{
  "user": {
    "first_name": "Nova",
    "company": "Northwind Ops",
    "plan": "Scale"
  },
  "metrics": {
    "trial_day": 24,
    "trial_total": 30,
    "automations_live": 12,
    "segments": 38,
    "deliverability": 99.1
  },
  "checklist": [
    { "label": "Connect ESP credentials", "status": "done" },
    { "label": "Import marketing audiences", "status": "done" },
    { "label": "QA the upgrade journey", "status": "in-progress" },
    { "label": "Flip on billing nudges", "status": "todo" }
  ],
  "actions": [
    { "label": "Book a strategy call", "href": "https://mailrend.app/call" },
    { "label": "Download HTML export", "href": "https://mailrend.app/export" }
  ]
}`;

export const demoTemplate = `{% assign progress = metrics.trial_day | times: 100 | divided_by: metrics.trial_total %}
<section class="canvas">
  <style>
    .canvas {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #050815;
      padding: 32px;
      color: #0f172a;
    }
    .card {
      max-width: 640px;
      margin: 0 auto;
      border-radius: 28px;
      padding: 36px;
      background: radial-gradient(circle at top left, rgba(99, 102, 241, 0.25), transparent 55%), #f8fafc;
      box-shadow: 0 35px 90px rgba(15, 23, 42, 0.35);
    }
    .eyebrow {
      font-size: 11px;
      letter-spacing: 0.4em;
      text-transform: uppercase;
      color: #6366f1;
    }
    .heading {
      font-size: 28px;
      font-weight: 600;
      margin: 12px 0 6px;
      color: #0f172a;
    }
    .subhead {
      font-size: 15px;
      color: #475569;
      margin-bottom: 20px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(14, 165, 233, 0.12);
      color: #0ea5e9;
      font-size: 12px;
      font-weight: 600;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 16px;
      margin: 24px 0;
    }
    .stat {
      border-radius: 20px;
      padding: 16px;
      background: white;
      border: 1px solid #e2e8f0;
    }
    .stat span {
      display: block;
    }
    .stat .label {
      font-size: 12px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #94a3b8;
    }
    .stat .value {
      margin-top: 10px;
      font-size: 28px;
      font-weight: 600;
      color: #0f172a;
    }
    .progress {
      margin: 8px 0 24px;
    }
    .progress-label {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #475569;
      margin-bottom: 8px;
    }
    .progress-bar {
      width: 100%;
      height: 12px;
      border-radius: 999px;
      background: #e2e8f0;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #0ea5e9, #22d3ee);
    }
    .checklist {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 12px;
    }
    .checklist li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-radius: 16px;
      background: rgba(15, 23, 42, 0.04);
      font-size: 14px;
    }
    .checklist li[data-status="done"] {
      border: 1px solid rgba(34, 197, 94, 0.4);
      background: rgba(34, 197, 94, 0.08);
    }
    .checklist li[data-status="in-progress"] {
      border: 1px solid rgba(250, 204, 21, 0.4);
      background: rgba(250, 204, 21, 0.08);
    }
    .checklist li[data-status="todo"] {
      border: 1px dashed rgba(148, 163, 184, 0.8);
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 28px;
    }
    .btn {
      padding: 12px 20px;
      border-radius: 16px;
      font-weight: 600;
      font-size: 14px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 120ms ease;
    }
    .btn:hover {
      transform: translateY(-2px);
    }
    .btn-solid {
      background: linear-gradient(120deg, #0ea5e9, #6366f1);
      color: white;
      box-shadow: 0 15px 35px rgba(79, 70, 229, 0.35);
    }
    .btn-ghost {
      border: 1px solid rgba(15, 23, 42, 0.12);
      color: #0f172a;
      background: white;
    }
  </style>

  <div class="card">
    <p class="eyebrow">MailRend Scale · {{ user.company }}</p>
    <h1 class="heading">Welcome back, {{ user.first_name }}.</h1>
    <p class="subhead">You're on day {{ metrics.trial_day }} of {{ metrics.trial_total }}. Keep the launch momentum going.</p>
    <span class="badge">{{ user.plan }} plan live</span>

    <div class="stats-grid">
      <div class="stat">
        <span class="label">Live automations</span>
        <span class="value">{{ metrics.automations_live }}</span>
      </div>
      <div class="stat">
        <span class="label">Segments synced</span>
        <span class="value">{{ metrics.segments }}</span>
      </div>
      <div class="stat">
        <span class="label">Deliverability</span>
        <span class="value">{{ metrics.deliverability }}%</span>
      </div>
    </div>

    <div class="progress">
      <div class="progress-label">
        <span>Onboarding completion</span>
        <span>{{ progress }}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: {{ progress }}%;"></div>
      </div>
    </div>

    <ul class="checklist">
      {% for item in checklist %}
      <li data-status="{{ item.status }}">
        <span>{{ item.label }}</span>
        {% if item.status == "done" %}
          <span class="dot" style="background:#22c55e"></span>
        {% elsif item.status == "in-progress" %}
          <span class="dot" style="background:#facc15"></span>
        {% else %}
          <span class="dot" style="background:#cbd5f5"></span>
        {% endif %}
      </li>
      {% endfor %}
    </ul>

    <div class="actions">
      {% for action in actions %}
        <a href="{{ action.href }}" class="btn {% if forloop.first %}btn-solid{% else %}btn-ghost{% endif %}">
          {{ action.label }}
        </a>
      {% endfor %}
    </div>
  </div>
</section>`;
