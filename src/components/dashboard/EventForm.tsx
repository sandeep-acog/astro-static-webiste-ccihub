type EventFormData = {
  title: string;
  date: string;
  location: string;
};

type EventFormProps = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

const EventForm = ({ data, onChange }: EventFormProps) => {
  return (
    <>
      <label className="field-wrap">
        <span>Title</span>
        <input
          value={data.title}
          onChange={(event) => onChange({ ...data, title: event.target.value })}
          placeholder="Event title"
        />
      </label>

      <label className="field-wrap">
        <span>Date & time</span>
        <input
          type="datetime-local"
          value={data.date}
          onChange={(event) => onChange({ ...data, date: event.target.value })}
        />
      </label>

      <label className="field-wrap">
        <span>Location</span>
        <input
          value={data.location}
          onChange={(event) =>
            onChange({ ...data, location: event.target.value })
          }
          placeholder="Location"
        />
      </label>

      <style>{`
        .field-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .field-wrap span {
          color: var(--color-text-muted);
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .field-wrap input {
          border: var(--border-subtle);
          border-radius: var(--radius-md);
          background: var(--color-bg-page);
          color: var(--color-text-heading);
          font: inherit;
          padding: 0.6rem 0.7rem;
          outline: none;
        }
      `}</style>
    </>
  );
};

export default EventForm;
