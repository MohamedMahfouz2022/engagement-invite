import { Fleuron } from "./Ornaments";
import "./floral.css";

export type FloralCardProps = {
  groom: string;
  bride: string;
  eventLabel: string;
  message: string;
  dateText: string;
  timeText: string;
  venue: string;
  address: string | null;
  mapUrl: string | null;
};

export default function FloralLetterpress({
  groom,
  bride,
  eventLabel,
  message,
  dateText,
  timeText,
  venue,
  address,
  mapUrl,
}: FloralCardProps) {
  const place = address ? `${venue}، ${address}` : venue;
  return (
    <main className="fl-page" dir="rtl">
      <article className="fl-card fl-a">
        <div className="fl-frame" aria-hidden="true" />
        <div className="fl-a-inner">
          <p className="fl-bism">بسم الله الرحمن الرحيم</p>
          <p className="fl-kick">{eventLabel}</p>
          <div className="fl-dv">
            <Fleuron width={18.519} />
          </div>
          <h1 className="fl-names">
            <span>{groom}</span>
            <span>{bride}</span>
          </h1>
          <p className="fl-lede">{message}</p>
          <div className="fl-rule" aria-hidden="true" />
          <div className="fl-bot">
            <p className="fl-d">{dateText}</p>
            <p className="fl-d">{timeText}</p>
            <p className="fl-m">
              {mapUrl ? (
                <a className="fl-venue-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
                  {place}
                </a>
              ) : (
                place
              )}
            </p>
          </div>
          <div className="fl-end">
            <Fleuron width={14.815} />
          </div>
        </div>
      </article>
    </main>
  );
}
