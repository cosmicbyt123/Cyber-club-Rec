'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { tools } from '../data/tools';
import { AnimatedBackground } from '@/components/core/animated-background';

const categories = ['All', 'Network', 'Web', 'Analysis', 'Passwords', 'Environment', 'Lab'];

export function Tools() {
  const [filter, setFilter] = useState('All');

  return (
    <section id="tools" className="content-section">
      <SectionTitle
        node="04"
        label="THE LEARNING LAB"
        title="Cyber arsenal."
        description="Know your tools. Understand their purpose. Practice only in environments you own or have permission to test."
      />
      <div className="filter-tabs flex flex-wrap items-center" role="tablist" aria-label="Tool categories">
        <AnimatedBackground
          defaultValue={filter}
          value={filter}
          onValueChange={(val) => {
            if (val) setFilter(val);
          }}
          className="rounded-sm bg-[#a3ff12]/12 border-b-2 border-[#a3ff12]"
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.3,
          }}
        >
          {categories.map((c) => (
            <button
              key={c}
              data-id={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              data-state={filter === c ? 'active' : 'inactive'}
              onClick={() => setFilter(c)}
              className="px-4 py-3 text-xs font-mono transition-colors duration-200 text-[#94a299] hover:text-[#e7eee9] data-[checked=true]:text-[#a3ff12]"
            >
              {c}
            </button>
          ))}
        </AnimatedBackground>
      </div>
      <div className="tools-grid">
        {tools
          .filter((t) => filter === 'All' || t.category === filter)
          .map((t) => (
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tool-card"
              key={t.name}
            >
              <div className="tool-top">
                <span className="tool-mark">{t.code}</span>
                <span className="level">
                  {t.level}{' '}
                  <ArrowUpRight
                    size={14}
                    style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '2px' }}
                  />
                </span>
              </div>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
              <span className="tool-category">{t.category.toUpperCase()}</span>
            </a>
          ))}
      </div>
    </section>
  );
}
