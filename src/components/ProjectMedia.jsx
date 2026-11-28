// Screenshots and recordings shown under a project row. Items with `light`/`dark` sources
// swap with the site theme; `src` items are the same in both.
function Shot({ item }) {
  const common = { alt: item.alt, width: item.w, height: item.h, loading: 'lazy', decoding: 'async' };
  if (item.src) return <img className="pm-img" src={item.src} {...common} />;
  return (
    <>
      <img className="pm-img pm-light" src={item.light} {...common} />
      <img className="pm-img pm-dark" src={item.dark} {...common} aria-hidden="true" alt="" />
    </>
  );
}

function Frame({ item }) {
  const body = <Shot item={item} />;
  if (item.kind === 'bare') return <div className="pm-bare">{body}</div>;
  const Tag = item.href ? 'a' : 'div';
  return (
    <Tag className={'pm-frame pm-' + item.kind} {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span className="pm-bar" aria-hidden="true">
        <span className="pm-dots"><i></i><i></i><i></i></span>
        <span className="pm-url">{item.label}</span>
        {item.href && <span className="pm-open">Open ↗</span>}
      </span>
      {body}
    </Tag>
  );
}

export default function ProjectMedia({ media }) {
  // Two landscape frames share the row evenly; a frame + phone uses the wide/narrow split.
  const pair = media.length === 2 && media.every((m) => m.kind === 'browser');
  return (
    <div className={'pm-grid ' + (pair ? 'pm-pair' : 'pm-n' + media.length)}>
      {media.map((item) => (
        <figure key={item.label || item.alt} className={'pm-item pm-item-' + item.kind}>
          <Frame item={item} />
          {item.caption && <figcaption className="pm-cap">{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
