import { useState, type KeyboardEvent } from 'react';
import { CalendarClock, MapPin } from 'lucide-react';
import { SITE_CONFIG, type ScheduleSession } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

type CategoryFilter = 'All' | ScheduleSession['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Strength', 'Bodybuilding', 'Functional', 'HIIT', 'Coaching'];

export function ScheduleSection() {
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  const days = SITE_CONFIG.schedule.days;
  const activeDay = days[selectedDayIdx] ?? days[0];

  const filteredSessions = activeDay.sessions.filter(
    (s) => categoryFilter === 'All' || s.category === categoryFilter
  );

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedDayIdx((idx + 1) % days.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedDayIdx((idx - 1 + days.length) % days.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSelectedDayIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSelectedDayIdx(days.length - 1);
    }
  };

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className={`section schedule ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="schedule-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Club Timetable</p>
            <h2 id="schedule-heading" className="section-title">
              {SITE_CONFIG.schedule.sectionTitle}
            </h2>
          </div>
          <div>
            <p className="section-lead">{SITE_CONFIG.schedule.sectionSubtitle}</p>
            <p className="demo-config-note">
              <CalendarClock size={15} aria-hidden="true" />
              <span>{SITE_CONFIG.schedule.sampleNotice}</span>
            </p>
          </div>
        </div>

        <div className="schedule-controls">
          <div className="schedule-days" role="tablist" aria-label="Select day of week">
            {days.map((dayObj, idx) => {
              const isSelected = idx === selectedDayIdx;
              return (
                <button
                  key={dayObj.day}
                  id={`schedule-tab-${dayObj.day}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="schedule-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`day-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedDayIdx(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span className="day-tab__short">{dayObj.day}</span>
                  <span className="day-tab__count mono-code">{dayObj.sessions.length}</span>
                </button>
              );
            })}
          </div>

          <div className="schedule-filters" role="group" aria-label="Filter sessions by discipline">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat}
                className={`filter-chip ${categoryFilter === cat ? 'is-active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          id="schedule-tabpanel"
          role="tabpanel"
          aria-labelledby={`schedule-tab-${activeDay.day}`}
          className="schedule-ledger"
        >
          <div className="schedule-ledger__header">
            <h3 className="schedule-ledger__day">{activeDay.fullDay}</h3>
            <span className="mono-code schedule-ledger__meta">
              {filteredSessions.length} {filteredSessions.length === 1 ? 'BLOCK' : 'BLOCKS'} SCHEDULED
            </span>
          </div>

          {filteredSessions.length === 0 ? (
            <div className="schedule-empty">
              <p>
                No dedicated <strong>{categoryFilter}</strong> blocks scheduled on {activeDay.fullDay}. Open iron floor remains accessible during club hours.
              </p>
              <button
                type="button"
                className="btn btn--steel btn--sm"
                onClick={() => setCategoryFilter('All')}
              >
                Show All {activeDay.fullDay} Blocks
              </button>
            </div>
          ) : (
            <ul className="schedule-rows">
              {filteredSessions.map((session) => {
                const waLink = buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.brand.name}, I would like to reserve or enquire about "${session.program}" on ${activeDay.fullDay} (${session.time}).`
                );
                return (
                  <li key={session.id} className="schedule-row">
                    <div className="schedule-row__time mono-code">{session.time}</div>
                    <div className="schedule-row__info">
                      <h4 className="schedule-row__title">{session.program}</h4>
                      <div className="schedule-row__sub">
                        <span className="schedule-row__category">{session.category}</span>
                        <span className="schedule-row__zone">
                          <MapPin size={13} aria-hidden="true" />
                          {session.zone}
                        </span>
                      </div>
                    </div>
                    <div className="schedule-row__intensity mono-code">{session.intensity}</div>
                    <div className="schedule-row__action">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="schedule-reserve-link"
                        aria-label={`Reserve ${session.program} on ${activeDay.fullDay} via WhatsApp`}
                      >
                        <WhatsAppIcon size={15} />
                        <span>Reserve Slot</span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
