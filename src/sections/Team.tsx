'use client';

import { ArrowUpRight, UserRound } from 'lucide-react';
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
import { facultyCoordinators, studentCoordinators, TeamMember } from '../data/team';

function Group({ title, members }: { title: string; members: TeamMember[] }) {
  return (
    <div className="team-group">
      <h3 className="group-label">
        {title}
        <span>{members.length.toString().padStart(2, '0')} PERSONNEL FILES</span>
      </h3>
      <div className="three-grid">
        {members.map((m) => (
          <MorphingDialog
            key={m.id}
            transition={{
              type: 'spring',
              bounce: 0.05,
              duration: 0.28,
            }}
          >
            <MorphingDialogTrigger className="person-card w-full text-left">
              <div className="person-photo">
                {m.image ? (
                  <MorphingDialogImage src={m.image} alt={m.name || m.role} />
                ) : (
                  <>
                    <UserRound />
                    <span>PHOTO TO BE ADDED</span>
                  </>
                )}
                <b>{m.id}</b>
              </div>
              <div className="person-info flex flex-col justify-center">
                <MorphingDialogTitle>
                  <h4>{m.name || 'To be announced'}</h4>
                </MorphingDialogTitle>
                <MorphingDialogSubtitle>
                  <p>{m.role}</p>
                </MorphingDialogSubtitle>
                <small>
                  {[m.department, m.year].filter(Boolean).join(' / ') ||
                    'Department / year to be added'}
                </small>
              </div>
            </MorphingDialogTrigger>

            <MorphingDialogContainer>
              <MorphingDialogContent
                style={{ borderRadius: '20px' }}
                className="pointer-events-auto relative flex max-h-[90svh] w-full max-w-[460px] flex-col overflow-y-auto border border-[#4a663c] bg-[#0b150f] text-[#e7eee9] shadow-2xl"
              >
                <MorphingDialogClose />
                {m.image && (
                  <MorphingDialogImage
                    src={m.image}
                    alt={m.name || m.role}
                    className="h-auto max-h-[60vh] w-full bg-[#060c08] object-contain"
                  />
                )}
                <div className="p-6">
                  <span className="eyebrow">PERSONNEL FILE / {m.id}</span>
                  <MorphingDialogTitle className="mt-3 text-2xl font-bold text-[#e7eee9]">
                    {m.name || 'To be announced'}
                  </MorphingDialogTitle>
                  <MorphingDialogSubtitle className="mt-1 text-sm font-mono text-[#76c893]">
                    {m.role}
                  </MorphingDialogSubtitle>
                  <MorphingDialogDescription
                    disableLayoutAnimation
                    variants={{
                      initial: { opacity: 0, scale: 0.95, y: 20 },
                      animate: { opacity: 1, scale: 1, y: 0 },
                      exit: { opacity: 0, scale: 0.95, y: 20 },
                    }}
                    className="mt-4 space-y-3"
                  >
                    <p className="text-sm text-[#93a399]">
                      {[m.department, m.year].filter(Boolean).join(' / ') ||
                        'Department / year to be added'}
                    </p>
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#76c893] underline underline-offset-4 hover:text-[#b5e48c]"
                      >
                        VIEW LINKEDIN PROFILE <ArrowUpRight size={14} />
                      </a>
                    )}
                  </MorphingDialogDescription>
                </div>
              </MorphingDialogContent>
            </MorphingDialogContainer>
          </MorphingDialog>
        ))}
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="content-section team-section">
      <SectionTitle
        node="06"
        label="COMMAND STRUCTURE"
        title="People behind the system."
        description="Guided by faculty. Driven by students. Built on shared curiosity."
      />
      <Group title="FACULTY COORDINATORS" members={facultyCoordinators} />
      <Group title="STUDENT COORDINATORS" members={studentCoordinators} />
    </section>
  );
}
