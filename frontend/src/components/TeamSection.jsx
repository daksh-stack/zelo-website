import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './TeamSection.css';

const TEAM_MEMBERS = [
  {
    id: 'daksh',
    name: 'Daksh Hardiya',
    role: 'Founder',
    image: 'daksh.jpg',
    initials: 'DH',
    linkedin: 'https://www.linkedin.com/in/daksh-hardiya/',
    variant: 'lead',
  },
  {
    id: 'devansh',
    name: 'Devansh Soni',
    role: 'Zelo Team',
    image: 'devansh.jpg',
    initials: 'DS',
    linkedin: 'https://www.linkedin.com/in/devansh-soni-automation/',
    variant: 'secondary-lead',
  },
  {
    id: 'pragati',
    name: 'Pragati Jain',
    role: 'Zelo Team',
    image: 'pragati.jpg',
    initials: 'PJ',
    linkedin: 'https://www.linkedin.com/in/pragati-jain-',
    variant: 'standard',
  },
  {
    id: 'mohit',
    name: 'Mohit Ostwal Kumawat',
    role: 'Zelo Team',
    image: 'mohit.jpg',
    initials: 'MK',
    linkedin: 'https://www.linkedin.com/in/mohit-ostwal-kumawat123/',
    variant: 'standard',
  },
  {
    id: 'harshita',
    name: 'Harshita Savner',
    role: 'Zelo Team',
    image: 'harshita.jpg',
    initials: 'HS',
    linkedin: 'https://www.linkedin.com/in/harshita-savner-995700332',
    variant: 'standard',
  },
];

const ENTRANCES = [
  { opacity: 0, y: 42, scale: 0.96 },
  { opacity: 0, x: 48, rotateY: -8, scale: 0.96 },
  { opacity: 0, x: -48, rotateY: 8, scale: 0.96 },
  { opacity: 0, y: 54, rotateX: -8, scale: 0.95 },
  { opacity: 0, scale: 0.9, y: 36 },
];

export function TeamSection() {
  const reduced = useReducedMotion();
  const [missingImages, setMissingImages] = useState({});

  const handleImageError = (id) => {
    setMissingImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <div className="ts-grid">
      {TEAM_MEMBERS.map((member, idx) => {
        const isMissing = Boolean(missingImages[member.id]);
        const cardClass = [
          'ts-card',
          member.variant === 'lead' ? 'ts-card--lead' : '',
          member.variant === 'secondary-lead' ? 'ts-card--secondary-lead' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <motion.article
            key={member.id}
            className={cardClass}
            initial={reduced ? false : ENTRANCES[idx % ENTRANCES.length]}
            whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
            whileHover={reduced ? undefined : { y: -6 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: 'spring', stiffness: 74, damping: 18, mass: 0.9, delay: idx * 0.06 }
            }
            style={{ transformPerspective: 1100 }}
          >
            <div className="ts-media">
              {!isMissing ? (
                <img
                  src={`/images/team/${member.image}`}
                  alt={`${member.name} — ${member.role} at Zelo`}
                  className="ts-photo"
                  loading="lazy"
                  onError={() => handleImageError(member.id)}
                />
              ) : (
                <div className="ts-placeholder" role="img" aria-label={`Portrait placeholder for ${member.name}`}>
                  <div className="ts-initials">{member.initials}</div>
                  <span className="ts-placeholder-label">Portrait Asset Pending</span>
                  <code className="ts-placeholder-file">/images/team/{member.image}</code>
                </div>
              )}
              <div className="ts-media-vignette" aria-hidden="true" />
              <span className="ts-index">{String(idx + 1).padStart(2, '0')}</span>
            </div>

            <div className="ts-body">
              <span className="ts-role">{member.role}</span>
              <h3 className="ts-name">{member.name}</h3>
              <div className="ts-foot">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-linkedin"
                  aria-label={`View ${member.name} on LinkedIn (opens in a new tab)`}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <span className="ts-badge">ZELO</span>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

export default TeamSection;
