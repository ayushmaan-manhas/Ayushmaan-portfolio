import { useState } from 'react';
import { EMAIL, learning, places, skillGroups } from '../data';
import type { Place } from '../data';
import { Icon } from './Icon';

const placeIds = Object.keys(places) as Place[];
const allSkills = skillGroups.flatMap((g) => g.items);

export function SkillExplorer() {
  const [place, setPlace] = useState<Place | null>(null);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const matches = (name: string, used: Place[]) => (!place || used.includes(place)) && name.toLowerCase().includes(term);
  const count = allSkills.filter(([name, used]) => matches(name, used)).length;
  const isLearning = term !== '' && learning.some((l) => l.toLowerCase().includes(term));
  const used = allSkills.find(([name]) => name === picked)?.[1];

  let summary = `${count} of ${allSkills.length} skills${place ? ` used at ${places[place]}` : ''}`;
  if (place === 'banktech' || place === 'shack') summary = `${count} of ${allSkills.length} skills used in ${places[place]}`;
  if (picked && used) summary = used.length ? `${picked}: ${used.map((u) => places[u]).join(' and ')}` : `${picked}: part of my general toolkit`;
  else if (count === 0 && isLearning) summary = 'Learning that one now, see below.';

  return (
    <>
      <div className="skill-tools">
        <label className="skill-search">
          <Icon name="search" />
          <input type="search" value={query} placeholder="Search a skill, such as Laravel" aria-label="Search skills" onChange={(e) => { setQuery(e.target.value); setPicked(null); }} />
        </label>
        <div className="segments" role="group" aria-label="Where I used it">
          <button type="button" aria-pressed={place === null} onClick={() => { setPlace(null); setPicked(null); }}>Everywhere</button>
          {placeIds.map((id) => <button key={id} type="button" aria-pressed={place === id} onClick={() => { setPlace(id); setPicked(null); }}>{places[id]}</button>)}
        </div>
      </div>
      <p className="skill-summary" role="status">
        {count === 0 && !isLearning ? <>Not on the list. <a href={`mailto:${EMAIL}`}>Ask me about it</a></> : summary}
      </p>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <div>
              {group.items.map(([name, usedAt]) => (
                <button key={name} type="button" className={matches(name, usedAt) ? 'skill' : 'skill is-off'} aria-pressed={picked === name} onClick={() => setPicked(picked === name ? null : name)}>{name}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="skill-learning"><b>Learning now:</b> hands-on practice with Redis, Docker, Kubernetes and Python.</p>
    </>
  );
}
