import { MapPin, NameOrnament } from "./Ornaments";
import type { FloralCardProps } from "./FloralLetterpress";
import "./floral.css";

export default function FloralClassic({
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
  return (
    <main className="fl-page" dir="rtl">
      <article className="fl-card fl-b">
        <div className="fl-frame" aria-hidden="true" />
        <div className="fl-b-inner">
          <p className="fb-bism">بسم الله الرحمن الرحيم</p>
          <p className="fb-invite">نتشرف بدعوتكم لحضور {eventLabel}</p>
          <h1 className="fb-names">
            <span>{groom}</span>
            <NameOrnament width={10.185} />
            <span>{bride}</span>
          </h1>
          <p className="fb-line">{message}</p>
          <div className="fb-meta">
            <div className="fb-cell">
              <small>التاريخ</small>
              <strong>{dateText}</strong>
            </div>
            <span className="fb-sep" aria-hidden="true" />
            <div className="fb-cell">
              <small>الوقت</small>
              <strong>{timeText}</strong>
            </div>
            <span className="fb-sep" aria-hidden="true" />
            <div className="fb-cell">
              <small>المكان</small>
              <strong>
                {mapUrl ? (
                  <a className="fl-venue-link fb-venue" href={mapUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin width={1.3} />
                    {venue}
                  </a>
                ) : (
                  <span className="fb-venue">
                    <MapPin width={1.3} />
                    {venue}
                  </span>
                )}
                {address ? (
                  <>
                    <br />
                    {address}
                  </>
                ) : null}
              </strong>
            </div>
          </div>
          <p className="fb-foot">حضوركم يسعدنا ويكمل فرحتنا</p>
        </div>
      </article>
    </main>
  );
}
