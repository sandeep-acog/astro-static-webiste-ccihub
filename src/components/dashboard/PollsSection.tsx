import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardPollsMock, type DashboardPoll } from "../../data/dashboardMock";
import SimplePopover from "./SimplePopover";
import PollForm from "./PollForm";

const emptyPoll = {
  question: "",
  optionsText: "",
};

const PollsSection = () => {
  const [polls, setPolls] = useState<DashboardPoll[]>(dashboardPollsMock);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [editingPoll, setEditingPoll] = useState<DashboardPoll | null>(null);
  const [formData, setFormData] = useState(emptyPoll);

  const isEditing = !!editingPoll;

  const parseOptions = (rawText: string) =>
    rawText
      .split(",")
      .map((option) => option.trim())
      .filter(Boolean);

  const onOpenCreate = () => {
    setFormData(emptyPoll);
    setEditingPoll(null);
    setIsPopoverOpen(true);
  };

  const onOpenEdit = (poll: DashboardPoll) => {
    setEditingPoll(poll);
    setFormData({
      question: poll.question,
      optionsText: poll.options.join(", "),
    });
    setIsPopoverOpen(true);
  };

  const onClosePopover = () => {
    setIsPopoverOpen(false);
    setEditingPoll(null);
    setFormData(emptyPoll);
  };

  const onSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const options = parseOptions(formData.optionsText);
    if (!formData.question.trim() || options.length < 2) {
      toast.error("Question and at least 2 options are required");
      return;
    }

    if (isEditing && editingPoll) {
      // Handle edit
      setPolls((prev) =>
        prev.map((item) =>
          item.id === editingPoll.id
            ? {
                ...item,
                question: formData.question.trim(),
                options,
              }
            : item,
        ),
      );
      toast.success("Poll updated");
    } else {
      // Handle create
      setPolls((prev) => [
        {
          id: `poll_${Date.now()}`,
          question: formData.question.trim(),
          options,
        },
        ...prev,
      ]);
      toast.success("Poll created");
    }

    onClosePopover();
  };

  const onDelete = (poll: DashboardPoll) => {
    const shouldDelete = window.confirm("Delete this poll?");
    if (!shouldDelete) {
      return;
    }

    setPolls((prev) => prev.filter((item) => item.id !== poll.id));
    toast.success("Poll deleted");
  };

  return (
    <section className="manager-shell">
      <div className="section-actions">
        <button type="button" className="btn btn-primary" onClick={onOpenCreate}>
          <Plus size={16} />
          New Poll
        </button>
      </div>

      <div className="cards-grid">
        {polls.map((poll) => (
          <article key={poll.id} className="manager-card">
            <h3>{poll.question}</h3>

            <ul className="options-list">
              {poll.options.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>

            <div className="card-actions">
              <button type="button" className="table-btn" onClick={() => onOpenEdit(poll)}>
                <Pencil size={14} />
                Edit
              </button>
              <button type="button" className="table-btn danger" onClick={() => onDelete(poll)}>
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      <SimplePopover
        open={isPopoverOpen}
        title={isEditing ? "Edit Poll" : "Create Poll"}
        submitLabel={isEditing ? "Save" : "Create"}
        onClose={onClosePopover}
        onSubmit={onSubmitForm}
      >
        <PollForm data={formData} onChange={setFormData} />
      </SimplePopover>

      <style>{`
        .manager-shell {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .section-actions {
          display: flex;
          justify-content: flex-end;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--space-4);
        }

        .manager-card {
          border: var(--border-subtle);
          border-radius: var(--radius-lg);
          background: var(--color-bg-modal);
          box-shadow: var(--shadow-soft);
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .manager-card h3 {
          margin: 0;
          font-size: 1.05rem;
        }

        .options-list {
          margin: 0;
          padding-left: 1.1rem;
          color: var(--color-text-body);
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .card-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: auto;
        }

        .table-btn {
          border: var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0.45rem 0.7rem;
          background: var(--color-bg-page);
          color: var(--color-text-heading);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-weight: 700;
          font-size: 0.8rem;
        }

        .table-btn.danger {
          color: #9a2a49;
          border-color: rgba(239, 71, 111, 0.45);
          background: rgba(239, 71, 111, 0.12);
        }
      `}</style>
    </section>
  );
};

export default PollsSection;
