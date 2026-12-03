import React from 'react';
import { profileData } from '../data/profile.js';

export default function ComponentTree() {
  const { ariaLabel, lines } = profileData.tree;

  return (
    <div className="tree" role="img" aria-label={ariaLabel}>
      <div className="bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {lines.map((line) => {
        const indentSpaces = '\u00A0\u00A0'.repeat(line.indent);

        if (line.isClosing) {
          return (
            <div key={line.i} className="tree-line" style={{ '--i': line.i }}>
              {indentSpaces}
              <span className="t">&lt;/{line.tag}&gt;</span>
            </div>
          );
        }

        if (line.isSelfClosing) {
          return (
            <div key={line.i} className="tree-line" style={{ '--i': line.i }}>
              {indentSpaces}
              <span className="t">&lt;{line.tag}</span>
              {line.prop && (
                <>
                  {' '}
                  <span className="a">{line.prop}</span>=
                  <span className="c">{line.val}</span>
                </>
              )}
              <span className="t"> /&gt;</span>
            </div>
          );
        }

        return (
          <div key={line.i} className="tree-line" style={{ '--i': line.i }}>
            {indentSpaces}
            <span className="t">&lt;{line.tag}&gt;</span>
          </div>
        );
      })}
    </div>
  );
}
