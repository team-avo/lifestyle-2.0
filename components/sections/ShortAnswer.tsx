import "@/styles/components/short-answer.css";

type Props = { lead: string; purpose: string; when: string; process: string };

export function ShortAnswer({ lead, purpose, when, process }: Props) {
  return (
    <aside className="sa" aria-label="The short answer">
      <div className="sa-inner">
        <div className="sa-eyebrow">The short answer</div>
        <p className="sa-lead">{lead}</p>
        <p className="sa-row">
          <strong>Purpose:</strong> {purpose}
        </p>
        <p className="sa-row">
          <strong>When needed:</strong> {when}
        </p>
        <p className="sa-row">
          <strong>Process overview:</strong> {process}
        </p>
      </div>
    </aside>
  );
}
