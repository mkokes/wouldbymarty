import { TOOLS_EYEBROW, TOOLS_HEADING, TOOLS_INTRO, WORKSHOP_TOOLS, type WorkshopTool } from '../lib/site';

function SegmentorMark() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="112" fill="#1C1410" />
      <g transform="translate(256 256)">
        <path
          d="M 0,-184 A 184,184 0 0,1 92,-159.3 L 52,-90.1 A 104,104 0 0,0 0,-104 Z"
          fill="#E8D4B4"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 92,-159.3 A 184,184 0 0,1 159.3,-92 L 90.1,-52 A 104,104 0 0,0 52,-90.1 Z"
          fill="#C8843E"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 159.3,-92 A 184,184 0 0,1 184,0 L 104,0 A 104,104 0 0,0 90.1,-52 Z"
          fill="#5C3A21"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 184,0 A 184,184 0 0,1 159.3,92 L 90.1,52 A 104,104 0 0,0 104,0 Z"
          fill="#A55233"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 159.3,92 A 184,184 0 0,1 92,159.3 L 52,90.1 A 104,104 0 0,0 90.1,52 Z"
          fill="#E8D4B4"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 92,159.3 A 184,184 0 0,1 0,184 L 0,104 A 104,104 0 0,0 52,90.1 Z"
          fill="#C8843E"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M 0,184 A 184,184 0 0,1 -92,159.3 L -52,90.1 A 104,104 0 0,0 0,104 Z"
          fill="#5C3A21"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M -92,159.3 A 184,184 0 0,1 -159.3,92 L -90.1,52 A 104,104 0 0,0 -52,90.1 Z"
          fill="#A55233"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M -159.3,92 A 184,184 0 0,1 -184,0 L -104,0 A 104,104 0 0,0 -90.1,52 Z"
          fill="#E8D4B4"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M -184,0 A 184,184 0 0,1 -159.3,-92 L -90.1,-52 A 104,104 0 0,0 -104,0 Z"
          fill="#C8843E"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M -159.3,-92 A 184,184 0 0,1 -92,-159.3 L -52,-90.1 A 104,104 0 0,0 -90.1,-52 Z"
          fill="#5C3A21"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <path
          d="M -92,-159.3 A 184,184 0 0,1 0,-184 L 0,-104 A 104,104 0 0,0 -52,-90.1 Z"
          fill="#A55233"
          stroke="#1C1410"
          strokeWidth="5"
        />
        <circle r="100" fill="none" stroke="#F6EFE4" strokeWidth="6" />
        <circle r="54" fill="#C8843E" stroke="#F6EFE4" strokeWidth="5" />
        <circle r="16" fill="#1C1410" />
      </g>
    </svg>
  );
}

function FretamatonMark() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="112" fill="#1C1410" />
      <g transform="translate(256 256) rotate(-25)">
        <polygon points="-58,-196 58,-196 82,196 -82,196" fill="#5C3A21" stroke="#E8D4B4" strokeWidth="6" />
        <line x1="-60" y1="-148" x2="60" y2="-148" stroke="#E8D4B4" strokeWidth="8" />
        <line x1="-64" y1="-88" x2="64" y2="-88" stroke="#C8843E" strokeWidth="5" />
        <line x1="-67" y1="-32" x2="67" y2="-32" stroke="#C8843E" strokeWidth="5" />
        <line x1="-70" y1="20" x2="70" y2="20" stroke="#C8843E" strokeWidth="5" />
        <line x1="-73" y1="68" x2="73" y2="68" stroke="#C8843E" strokeWidth="5" />
        <line x1="-76" y1="112" x2="76" y2="112" stroke="#C8843E" strokeWidth="5" />
        <line x1="-78" y1="152" x2="78" y2="152" stroke="#C8843E" strokeWidth="5" />
        <circle cx="0" cy="-60" r="10" fill="#F6EFE4" />
        <circle cx="0" cy="44" r="10" fill="#F6EFE4" />
        <circle cx="-22" cy="132" r="8" fill="#F6EFE4" />
        <circle cx="22" cy="132" r="8" fill="#F6EFE4" />
        <line x1="-38" y1="-196" x2="-52" y2="196" stroke="#F6EFE4" strokeWidth="3" opacity="0.7" />
        <line x1="-13" y1="-196" x2="-18" y2="196" stroke="#F6EFE4" strokeWidth="3" opacity="0.7" />
        <line x1="13" y1="-196" x2="18" y2="196" stroke="#F6EFE4" strokeWidth="3" opacity="0.7" />
        <line x1="38" y1="-196" x2="52" y2="196" stroke="#F6EFE4" strokeWidth="3" opacity="0.7" />
      </g>
    </svg>
  );
}

function HexcalculatorMark() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="112" fill="#1C1410" />
      <g stroke="#1C1410" strokeWidth="8" strokeLinejoin="round">
        <polygon points="256,82 328,124 328,208 256,250 184,208 184,124" fill="#E8D4B4" />
        <polygon points="184,208 256,250 256,334 184,376 112,334 112,250" fill="#C8843E" />
        <polygon points="328,208 400,250 400,334 328,376 256,334 256,250" fill="#A55233" />
        <polygon points="256,334 328,376 328,430 256,456 184,430 184,376" fill="#5C3A21" />
      </g>
      <circle cx="256" cy="166" r="14" fill="#1C1410" />
    </svg>
  );
}

function ToolMark({ id }: { id: string }) {
  if (id === 'segmentor') {
    return <SegmentorMark />;
  }
  if (id === 'fretamaton') {
    return <FretamatonMark />;
  }
  if (id === 'hexcalculator') {
    return <HexcalculatorMark />;
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#1C1410" />
      <circle cx="32" cy="32" r="14" fill="none" stroke="#C8843E" strokeWidth="4" />
    </svg>
  );
}

export function Tools({ tools = WORKSHOP_TOOLS }: { tools?: WorkshopTool[] }) {
  const single = tools.length === 1;

  return (
    <section id="tools" className="tools container" aria-labelledby="tools-heading">
      <div className="tools__header" data-reveal>
        <p className="eyebrow">{TOOLS_EYEBROW}</p>
        <h2 id="tools-heading" className="section-heading">
          {TOOLS_HEADING}
        </h2>
        <p className="tools__intro">{TOOLS_INTRO}</p>
      </div>

      <ul className={`tools-grid ${single ? 'tools-grid--single' : ''}`}>
        {tools.map((tool) => (
          <li key={tool.id} className="tool-card" data-reveal>
            <span className="tool-card__mark" aria-hidden="true">
              <ToolMark id={tool.id} />
            </span>
            <div className="tool-card__body">
              <div className="tool-card__meta">
                <span className="eyebrow">{tool.category}</span>
                <span className="tool-card__badge">{tool.status}</span>
              </div>
              <h3 className="tool-card__title">{tool.name}</h3>
              <p className="tool-card__summary">{tool.summary}</p>
              <div className="tool-card__features">
                {tool.features.map((feature) => (
                  <span key={feature} className="tool-card__feature">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="tool-card__actions">
                <a className="btn btn-primary" href={tool.url} target="_blank" rel="noopener noreferrer">
                  Launch {tool.name}
                </a>
                {tool.repoUrl && (
                  <a className="text-link" href={tool.repoUrl} target="_blank" rel="noopener noreferrer">
                    Source on GitHub <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
