type PollFormData = {
  question: string;
  optionsText: string;
};

type PollFormProps = {
  data: PollFormData;
  onChange: (data: PollFormData) => void;
};

const PollForm = ({ data, onChange }: PollFormProps) => {
  return (
    <>
      <label className="field-wrap">
        <span>Question</span>
        <input
          value={data.question}
          onChange={(event) =>
            onChange({ ...data, question: event.target.value })
          }
          placeholder="Poll question"
        />
      </label>

      <label className="field-wrap">
        <span>Options (comma separated)</span>
        <input
          value={data.optionsText}
          onChange={(event) =>
            onChange({ ...data, optionsText: event.target.value })
          }
          placeholder="Option A, Option B, Option C"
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

export default PollForm;
