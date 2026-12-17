import { useRef, useState } from "react";
import {
  ArrowUpRight, CalendarDays, ChartNoAxesCombined, Check, CircleCheck, Clock3, CreditCard,
  Database, LayoutDashboard, ListChecks, PanelsTopLeft, Plug, RefreshCw, ShieldCheck, X,
} from "lucide-react";

const sections = [
  { name: "Dashboard", Icon: LayoutDashboard, note: "Staff see the appointments, requests and activity for their business. Administrative changes are recorded in an audit trail." },
  { name: "Calendar", Icon: CalendarDays, note: "Availability combines the studio schedule with busy times from Google Calendar. A PostgreSQL hold protects the selected slot during checkout." },
  { name: "Bookings", Icon: ListChecks, note: "Some services need staff approval. Others let the customer pay immediately. Both paths check availability before confirming the appointment." },
  { name: "Finance", Icon: CreditCard, note: "Verified Stripe events update payment records. The backend ignores duplicate deliveries and flags late payments for review when a hold has expired." },
  { name: "Reports", Icon: ChartNoAxesCombined, note: "The reporting workspace summarizes business activity. Payment, refund and dispute records stay linked to the business that owns them." },
  { name: "Integrations", Icon: Plug, note: "Google Calendar shares busy times in both directions. Stripe handles checkout, and notification integrations deliver email and text messages." },
] as const;
const appointments = [
  ["09:00", "Bridal trial", "60 min"], ["11:30", "Brow styling", "45 min"],
  ["14:00", "Lip blush", "90 min"], ["16:00", "Makeup trial", "60 min"],
];
const ledger = [
  ["Bridal trial", "Payment", "$120"], ["Brow styling", "Payment", "$65"],
  ["Lip blush", "Deposit", "$80"], ["Makeup trial", "Refund", "−$25"],
];
const flows = [
  ["Check availability", "The calendar rules out existing bookings and external busy times."],
  ["Reserve the slot", "PostgreSQL holds the time while the customer pays. A second customer cannot claim it."],
  ["Verify the payment", "The server checks the Stripe notification before updating the payment record."],
  ["Confirm once", "A repeat delivery cannot create a second booking. A late payment goes to review if its hold has expired."],
  ["Sync the calendar", "The confirmed time is sent to Google Calendar. Staff can trace changes in the activity log."],
];

export function BlushTimeDemo() {
  const [tab, setTab] = useState(0);
  const [approved, setApproved] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = sections[tab];
  const confirmed = approved ? 4 : 3;

  return <div className="product-frame">
    <section className="blush" aria-label="BlushTime admin preview">
      <div className="blush-top"><b>BlushTime</b><span>Admin · Sample data</span></div>
      <div className="blush-layout">
        <div role="group" aria-label="BlushTime sections" className="blush-nav">
          {sections.map(({ name, Icon }, i) =>
            <button key={name} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
              <Icon size={15}/>{name}
            </button>)}
        </div>
        <div className="blush-page" key={tab}>
          <h3>{tab === 0 ? "Today" : active.name}</h3>
          {tab === 0 && <>
            <div className="blush-stats">
              {[[4, "Bookings"], [confirmed, "Confirmed"], [4 - confirmed, "Pending"]].map(([value, label]) =>
                <div key={label}><strong>{value}</strong>{label}</div>)}
            </div>
            <h4>Today’s appointments</h4>
          </>}
          {tab <= 2 && <div className="blush-list">
            {appointments.map(([time, name, duration], i) => {
              const pending = i === 3 && !approved;
              return <div key={time}>
                <time>{time}</time><b>{name}</b>
                {tab === 1 ? <span>{duration}</span> : pending
                  ? <button type="button" onClick={() => tab === 2 ? setApproved(true) : setTab(2)}>
                      {tab === 2 ? "Approve" : "Review"}</button>
                  : <span className="bt-ok"><Check size={12}/> Confirmed</span>}
              </div>;
            })}
          </div>}
          {tab === 1 && <p><Clock3 size={14}/> 12:30 – 13:30 · Google Calendar busy</p>}
          {tab === 2 && <p aria-live="polite">{approved ? "Request approved. Schedule updated." : "One request needs staff approval."}</p>}
          {tab === 3 && <>
            <div className="blush-total">Net payments <strong>$240 CAD</strong></div>
            <div className="blush-list">{ledger.map(([label, type, amount]) =>
              <div key={label}><span>{label}</span><small>{type}</small><b>{amount}</b></div>)}</div>
          </>}
          {tab === 4 && <>
            <h4>Bookings this week</h4>
            <div className="blush-bars">
              {[4, 7, 5, 8, 6, 9, 3].map((n, i) => <div key={i}>{n}<i style={{height: n * 9}}/>{["M","T","W","T","F","S","S"][i]}</div>)}
            </div>
            <p>42 bookings · Saturday was busiest</p>
          </>}
          {tab === 5 && <div className="blush-list">
            {["Google Calendar", "Stripe checkout", "Email notifications", "SMS reminders"].map(name =>
              <div key={name}><b>{name}</b><span className="bt-ok"><CircleCheck size={13}/> Enabled</span></div>)}
          </div>}
        </div>
      </div>
    </section>
    <div className="product-links">
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Database size={15}/> Behind the scenes <ArrowUpRight size={15}/>
      </button>
      <button type="button" aria-label="Reset demo" onClick={() => {setTab(0);setApproved(false);}}><RefreshCw size={14}/> Reset</button>
    </div>
    <dialog ref={dialog} className="ops-tour bt-tour" aria-label="BlushTime backend"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <header><h2>BlushTime <span>Backend</span></h2>
          <button type="button" aria-label="Close backend" onClick={() => dialog.current?.close()}><X size={19}/></button>
        </header>
        <h3><PanelsTopLeft size={18}/> {active.name}</h3><p>{active.note}</p>
        <h3><ShieldCheck size={18}/> From checkout to confirmation</h3>
        <ol>{flows.map(([name, detail], i) => <li key={name}><span>{i + 1}</span><div><b>{name}</b><p>{detail}</p></div></li>)}</ol>
      </div>
    </dialog>
  </div>;
}
