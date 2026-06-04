import { formatRoastBody } from "../utils/parseRoast";

const RoastBody = ({ text }) => {
  const parts = formatRoastBody(text);

  const bullets = parts.filter((p) => p.type === "bullet");
  const paras = parts.filter((p) => p.type === "para");

  return (
    <div className="roast-body">
      {paras.map((part) => (
        <p key={part.text} className="roast-body__para">
          {part.text}
        </p>
      ))}
      {bullets.length > 0 && (
        <ul className="roast-body__list">
          {bullets.map((part) => (
            <li key={part.text} className="roast-body__bullet">
              {part.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RoastBody;
