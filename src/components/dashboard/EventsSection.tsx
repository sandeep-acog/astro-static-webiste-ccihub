import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  dashboardEventsMock,
  type DashboardEvent,
} from "../../data/dashboardMock";
import SimplePopover from "./SimplePopover";
import EventForm from "./EventForm";

const emptyEvent = {
  title: "",
  date: "",
  location: "",
};

const EventsSection = () => {
  const [events, setEvents] = useState<DashboardEvent[]>(dashboardEventsMock);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<DashboardEvent | null>(null);
  const [formData, setFormData] = useState(emptyEvent);

  const isEditing = !!editingEvent;

  const onOpenCreate = () => {
    setFormData(emptyEvent);
    setEditingEvent(null);
    setIsPopoverOpen(true);
  };

  const onOpenEdit = (item: DashboardEvent) => {
    setEditingEvent(item);
    setFormData({
      title: item.title,
      date: item.date,
      location: item.location,
    });
    setIsPopoverOpen(true);
  };

  const onClosePopover = () => {
    setIsPopoverOpen(false);
    setEditingEvent(null);
    setFormData(emptyEvent);
  };

  const onSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.title.trim() || !formData.date || !formData.location.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    if (isEditing && editingEvent) {
      // Handle edit
      setEvents((prev) =>
        prev.map((item) =>
          item.id === editingEvent.id
            ? {
                ...item,
                title: formData.title.trim(),
                date: formData.date,
                location: formData.location.trim(),
              }
            : item,
        ),
      );
      toast.success("Event updated");
    } else {
      // Handle create
      setEvents((prev) => [
        {
          id: `evt_${Date.now()}`,
          title: formData.title.trim(),
          date: formData.date,
          location: formData.location.trim(),
        },
        ...prev,
      ]);
      toast.success("Event created");
    }

    onClosePopover();
  };

  //   Handle delete event with confirmation
  const onDelete = (eventItem: DashboardEvent) => {
    const shouldDelete = window.confirm(`Delete event \"${eventItem.title}\"?`);
    if (!shouldDelete) {
      return;
    }

    setEvents((prev) => prev.filter((item) => item.id !== eventItem.id));
    toast.success("Event deleted");
  };

  return (
    <section className="manager-shell">
      <div className="section-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenCreate}
        >
          <Plus size={16} />
          New Event
        </button>
      </div>

      {/* list events */}
      <div className="cards-grid">
        {events.map((eventItem) => (
          <article key={eventItem.id} className="manager-card">
            <p className="meta">{new Date(eventItem.date).toLocaleString()}</p>
            <h3>{eventItem.title}</h3>
            <p>{eventItem.location}</p>

            <div className="card-actions">
              <button
                type="button"
                className="table-btn"
                onClick={() => onOpenEdit(eventItem)}
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                type="button"
                className="table-btn danger"
                onClick={() => onDelete(eventItem)}
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      <SimplePopover
        open={isPopoverOpen}
        title={isEditing ? "Edit Event" : "Create Event"}
        submitLabel={isEditing ? "Save" : "Create"}
        onClose={onClosePopover}
        onSubmit={onSubmitForm}
      >
        <EventForm data={formData} onChange={setFormData} />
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
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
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

        .manager-card p {
          margin: 0;
        }

        .meta {
          color: var(--color-text-muted);
          font-size: 0.8rem;
          font-weight: 600;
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
    </section>
  );
};

export default EventsSection;
