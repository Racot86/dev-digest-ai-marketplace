export function ResultCard(props: { href: string; name: string; kind: string; description: string }) {
  return (
    <a className="card" href={props.href}>
      <h3>
        {props.name} <span className="badge">{props.kind}</span>
      </h3>
      <p className="clamp">{props.description}</p>
    </a>
  );
}
