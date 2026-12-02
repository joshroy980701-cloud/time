import fs from 'fs';
import path from 'path';
import CountdownDashboard, { EventItem } from '../components/CountdownDashboard';

function getSortedEvents(): EventItem[] {
  const filePath = path.join(process.cwd(), 'data', 'events.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  const events: EventItem[] = JSON.parse(raw);

  return events.sort(
    (a, b) => new Date(a.targetIso).getTime() - new Date(b.targetIso).getTime()
  );
}

export default function HomePage() {
  const events = getSortedEvents();

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            ACG &amp; J-POP 活動倒數計時站
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            即時追蹤日本動漫展、Cosplay 場次與 J-POP 演唱會開演倒數、場館位置與跨時區時間
          </p>
        </header>

        <CountdownDashboard events={events} />
      </div>
    </main>
  );
}
