import { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import { mockEvents } from '../data/mockExtras';
import { formatDateReadable } from '../utils/helpers';
import { useApp } from '../context/AppContext';

export default function EventsPage() {
  const { rsvpEvents, toggleEventRsvp } = useApp();
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Workshop', 'Hiring Drive', 'Career Clinic', 'Hackathon'];
  const visible = mockEvents.filter((e) => category === 'All' || e.category === category);

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Sample campus events · LocalStorage RSVP
          </div>
          <h1 className="page-title">Campus drives, workshops and hackathons</h1>
          <p className="page-subtitle">RSVP to upcoming sample sessions and hiring showcases across India.</p>
          <div className="flex-wrap" style={{ marginTop: '16px' }}>
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={category === cat ? 'primary' : 'secondary'}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="grid grid-2">
            {visible.map((evt) => {
              const going = rsvpEvents.includes(evt.id);
              return (
                <article key={evt.id} className="glass-card glass-card-hover" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="flex-between">
                    <span className="badge">{evt.category}</span>
                    <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{evt.spots}</span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>{evt.title}</h3>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Hosted by {evt.organizer}</div>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>{evt.description}</p>

                  <div className="flex-wrap tabular-nums" style={{ fontSize: '13px', color: 'var(--text-secondary)', gap: '12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {formatDateReadable(evt.date)}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {evt.time}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {evt.mode}
                    </span>
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                    <Button
                      variant={going ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => toggleEventRsvp(evt.id, evt.title)}
                    >
                      {going ? <><CheckCircle2 size={15} strokeWidth={1.6} /> Registered (demo)</> : 'RSVP (demo)'}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
