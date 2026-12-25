import type { Block } from '../../content/types';
import { Visual } from '../visuals/Visuals';
import { RichText } from './Inline';

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <p className="lesson-text">
          <RichText text={block.text} />
        </p>
      );
    case 'key':
      return (
        <aside className="callout callout--key">
          <span className="callout__label">{block.title ?? 'Key idea'}</span>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case 'tip':
      return (
        <aside className="callout callout--tip">
          <span className="callout__label">{block.title ?? 'Tip'}</span>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case 'warning':
      return (
        <aside className="callout callout--warn">
          <span className="callout__label">{block.title ?? 'Watch out'}</span>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className="lesson-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case 'example':
      return (
        <section className="example">
          <h4 className="example__title">Worked example · {block.title}</h4>
          <ol className="example__steps">
            {block.steps.map((step, i) => (
              <li key={i}>
                <RichText text={step} />
              </li>
            ))}
          </ol>
          {block.answer && (
            <p className="example__answer">
              <strong>Answer:</strong> <RichText text={block.answer} />
            </p>
          )}
        </section>
      );
    case 'vocab':
      return (
        <dl className="vocab-grid">
          {block.terms.map((t, i) => (
            <div key={i} className="vocab-card">
              <dt>{t.term}</dt>
              <dd>{t.meaning}</dd>
            </div>
          ))}
        </dl>
      );
    case 'table':
      return (
        <div className="table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <figure className="code-block">
          <pre tabIndex={0}>
            <code>{block.code}</code>
          </pre>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case 'quote':
      return (
        <blockquote className="lesson-quote">
          <p>
            <RichText text={block.text} />
          </p>
          {block.source && <cite>{block.source}</cite>}
        </blockquote>
      );
    case 'compare':
      return (
        <div className="compare-grid">
          <section className="compare-card">
            <h4>{block.left.title}</h4>
            <ul>
              {block.left.items.map((it, i) => (
                <li key={i}>
                  <RichText text={it} />
                </li>
              ))}
            </ul>
          </section>
          <section className="compare-card compare-card--right">
            <h4>{block.right.title}</h4>
            <ul>
              {block.right.items.map((it, i) => (
                <li key={i}>
                  <RichText text={it} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      );
    case 'visual':
      return <Visual spec={block.spec} caption={block.caption} />;
    default:
      return null;
  }
}

export function Blocks({ blocks }: { blocks: Block[] | undefined }) {
  if (!blocks || blocks.length === 0) return null;
  return (
    <div className="blocks">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}
