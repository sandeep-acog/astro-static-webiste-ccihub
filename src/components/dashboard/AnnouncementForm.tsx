type AnnouncementFormData = {
  title: string;
  message: string;
  date: string;
};

type AnnouncementFormProps = {
  data: AnnouncementFormData;
  onChange: (data: AnnouncementFormData) => void;
};

const AnnouncementForm = ({ data, onChange }: AnnouncementFormProps) => {
  return (
    <>
      <label className="field-wrap">
        <span>Title</span>
        <input
          value={data.title}
          onChange={(event) => onChange({ ...data, title: event.target.value })}
          placeholder="Announcement title"
        />
      </label>

      <label className="field-wrap">
        <span>Message</span>
        <textarea
          rows={4}
          value={data.message}
          onChange={(event) =>
            onChange({ ...data, message: event.target.value })
          }
          placeholder="Short update"
        />
      </label>

      <label className="field-wrap">
        <span>Date</span>
        <input
          type="date"
          value={data.date}
          onChange={(event) => onChange({ ...data, date: event.target.value })}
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

        .field-wrap input,
        .field-wrap textarea {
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

export default AnnouncementForm;
