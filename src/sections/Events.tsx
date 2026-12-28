'use client';
import { useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Fingerprint,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { AnimatedBackground } from '@/components/core/animated-background';
import { BorderTrail } from '@/components/core/border-trail';
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogClose,
  MorphingDialogDescription,
  MorphingDialogContainer,
} from '@/components/core/morphing-dialog';
import { SectionTitle } from '../components/SectionTitle';
import { events } from '../data/events';

const icons = [Fingerprint, Radio, ShieldCheck];

export function Events() {
  const [tab, setTab] = useState('all');
  const upcomingCount = events.filter((e) => e.status === 'upcoming').length;
  const filteredEvents = events.filter((e) => tab === 'all' || e.status === 'upcoming');

  return (
    <section id="events" className="content-section">
      <SectionTitle
        node="05"
        label="EVENT DATABASE"
        title="The next connection."
        description="Ideas become identities. Students become a community. Here’s what’s coming."
      />
      <div className="filter-tabs flex flex-wrap items-center" role="tablist" aria-label="Event filters">
        <AnimatedBackground
          defaultValue={tab}
          value={tab}
          onValueChange={(val) => {
            if (val) setTab(val);
          }}
          className="rounded-sm bg-[#a3ff12]/12 border-b-2 border-[#a3ff12]"
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.3,
          }}
        >
          <button
            data-id="all"
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            data-state={tab === 'all' ? 'active' : 'inactive'}
            onClick={() => setTab('all')}
            className="px-4 py-3 text-xs font-mono transition-colors duration-200 text-[#94a299] hover:text-[#e7eee9] data-[checked=true]:text-[#a3ff12]"
          >
            All events / {events.length}
          </button>
          <button
            data-id="upcoming"
            type="button"
            role="tab"
            aria-selected={tab === 'upcoming'}
            data-state={tab === 'upcoming' ? 'active' : 'inactive'}
            onClick={() => setTab('upcoming')}
            className="px-4 py-3 text-xs font-mono transition-colors duration-200 text-[#94a299] hover:text-[#e7eee9] data-[checked=true]:text-[#a3ff12]"
          >
            Upcoming events / {upcomingCount}
          </button>
        </AnimatedBackground>
      </div>

      <div className="three-grid events-grid">
        {filteredEvents.map((e, i) => {
          const Icon = icons[i % 3];
          const isUpcoming = e.status === 'upcoming';

          return (
            <MorphingDialog
              key={e.id}
              transition={{
                type: 'spring',
                bounce: 0.05,
                duration: 0.28,
              }}
            >
              <MorphingDialogTrigger className="event-card relative flex flex-col w-full text-left">
                {isUpcoming && (
                  <BorderTrail
                    size={90}
                    style={{
                      boxShadow: '0 0 28px 6px rgba(163, 255, 18, 0.35)',
                    }}
                  />
                )}
                <div className={'event-art event-art-' + i}>
                  {e.image ? (
                    <MorphingDialogImage src={e.image} alt={e.title} />
                  ) : (
                    <>
                      <Icon />
                      <span>EVENT FILE / {e.id}</span>
                    </>
                  )}
                  <b>{e.status.toUpperCase()}</b>
                </div>
                <div className="event-body flex flex-col grow">
                  <small>{e.tags.join(' / ')}</small>
                  <MorphingDialogTitle>
                    <h3>{e.title}</h3>
                  </MorphingDialogTitle>
                  <MorphingDialogSubtitle>
                    <p>{e.subtitle}</p>
                  </MorphingDialogSubtitle>
                  <span className="event-date">
                    <CalendarDays size={15} />
                    {e.date || 'Date to be announced'}
                  </span>
                  <span className="event-open mt-auto">
                    OPEN EVENT FILE <ArrowUpRight size={16} />
                  </span>
                </div>
              </MorphingDialogTrigger>

              <MorphingDialogContainer>
                <MorphingDialogContent
                  style={{ borderRadius: '20px' }}
                  className="pointer-events-auto relative flex max-h-[90svh] w-full max-w-[540px] flex-col overflow-y-auto border border-[#4a663c] bg-[#0b150f] text-[#e7eee9] shadow-2xl"
                >
                  <MorphingDialogClose />
                  {e.image && (
                    <MorphingDialogImage
                      className="h-auto max-h-[60vh] w-full bg-[#060c08] object-contain"
                      src={e.image}
                      alt={e.title}
                    />
                  )}
                  <div className="p-6">
                    <span className="eyebrow">
                      EVENT FILE / {e.id} · {e.status.toUpperCase()}
                    </span>
                    <MorphingDialogTitle className="mt-3 text-2xl font-bold leading-tight text-[#e7eee9]">
                      {e.title}
                    </MorphingDialogTitle>
                    <MorphingDialogSubtitle className="mt-1 text-sm text-[#93aa91]">
                      {e.subtitle}
                    </MorphingDialogSubtitle>
                    <MorphingDialogDescription
                      disableLayoutAnimation
                      variants={{
                        initial: { opacity: 0, scale: 0.95, y: 24 },
                        animate: { opacity: 1, scale: 1, y: 0 },
                        exit: { opacity: 0, scale: 0.95, y: 24 },
                      }}
                      className="mt-4 space-y-3"
                    >
                      <p className="text-[15px] leading-relaxed text-[#d7e3db]">
                        {e.description}
                      </p>
                      <p className="icon-line text-sm text-[#76c893]">
                        <CalendarDays size={17} />
                        {e.date || 'Date to be announced'}
                      </p>
                      <p className="icon-line text-sm text-[#93a399]">
                        <MapPin size={17} />
                        {e.venue}
                      </p>
                    </MorphingDialogDescription>
                  </div>
                </MorphingDialogContent>
              </MorphingDialogContainer>
            </MorphingDialog>
          );
        })}
      </div>
    </section>
  );
}
