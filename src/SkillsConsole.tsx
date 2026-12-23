import { SfPanel } from '@sweepframe/react';
import { type ComponentRef, type CSSProperties, useEffect, useRef, useState } from 'react';
import { type Skill, skillGroups, workItems } from './resume';

const workFor = (skill: Skill) => workItems.filter((item) => item.skills.includes(skill));

const banks = skillGroups.map((group) => {
  const skills: readonly Skill[] = group.skills;
  return {
    name: group.name,
    keys: skills.filter((skill) => workFor(skill).length > 0),
    also: skills.filter((skill) => workFor(skill).length === 0),
  };
});

/** Pick a skill to see the work behind it; other skills used in that work light up too. */
export function SkillsConsole() {
  const [selected, setSelected] = useState<Skill>('Go');
  const log = useRef<ComponentRef<typeof SfPanel>>(null);
  const pressed = useRef(false);
  const bankIndex = banks.findIndex((bank) => bank.keys.includes(selected));
  const related = new Set(workFor(selected).flatMap((item) => item.skills));

  // Bring the log into view if it is off screen after a press, as it can be on a phone.
  useEffect(() => {
    if (pressed.current) log.current?.scrollIntoView({ block: 'nearest' });
  }, [selected]);

  return (
    <div className="console">
      <div className="banks">
        {banks.map(({ name, keys, also }, index) => (
          <div
            className={`bank bank--${name.toLowerCase()}`}
            key={name}
            role="group"
            aria-label={name}
            style={{ order: index * 2 }}
          >
            <h3>{name}</h3>
            <div className="keys">
              {keys.map((skill) => (
                <button
                  className="sf-pill"
                  type="button"
                  key={skill}
                  aria-pressed={skill === selected}
                  data-related={related.has(skill) || undefined}
                  onClick={() => {
                    pressed.current = true;
                    setSelected(skill);
                  }}
                >
                  {skill}
                </button>
              ))}
            </div>
            {also.length > 0 && <p className="bank__also">Also: {also.join(', ')}</p>}
          </div>
        ))}
      </div>

      <SfPanel
        ref={log}
        className="console__log"
        heading="Where I used it"
        data-sf-density="compact"
        style={{ order: bankIndex * 2 + 1 }}
      >
        <p className="sf-visually-hidden" role="status">
          {selected}: {workFor(selected).length} entries
        </p>
        <div className="logs">
          {banks
            .flatMap((bank) => bank.keys)
            .map((skill) => (
              <div className="log" key={skill} data-active={skill === selected || undefined}>
                <h3>{skill}</h3>
                <ol>
                  {workFor(skill).map((item, index) => (
                    <li key={item.text} style={{ '--entry': index } as CSSProperties}>
                      <span className="log__source">{item.source}</span>
                      {item.text}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
        </div>
      </SfPanel>
    </div>
  );
}
