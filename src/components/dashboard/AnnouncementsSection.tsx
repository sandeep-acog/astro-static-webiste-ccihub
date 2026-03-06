import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  dashboardAnnouncementsMock,
  type DashboardAnnouncement,
} from "../../data/dashboardMock";
import SimplePopover from "./SimplePopover";
import AnnouncementForm from "./AnnouncementForm";

const emptyAnnouncement = {
  title: "",
  message: "",
  date: "",
};

const AnnouncementsSection = () => {
  const [announcements, setAnnouncements] = useState<DashboardAnnouncement[]>(
    dashboardAnnouncementsMock,
  );
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] =
    useState<DashboardAnnouncement | null>(null);
  const [formData, setFormData] = useState(emptyAnnouncement);

  const isEditing = !!editingAnnouncement;

  const onOpenCreate = () => {
    setFormData(emptyAnnouncement);
    setEditingAnnouncement(null);
    setIsPopoverOpen(true);
  };

  const onOpenEdit = (announcement: DashboardAnnouncement) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      message: announcement.message,
      date: announcement.date,
    });
    setIsPopoverOpen(true);
  };

  const onClosePopover = () => {
    setIsPopoverOpen(false);
    setEditingAnnouncement(null);
    setFormData(emptyAnnouncement);
  };

  //   Handle form submission for creating or editing an announcement
  const onSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.title.trim() || !formData.message.trim() || !formData.date) {
      toast.error("Please fill all fields");
      return;
    }

    if (isEditing && editingAnnouncement) {
      // Handle edit
      setAnnouncements((prev) =>
        prev.map((item) =>
          item.id === editingAnnouncement.id
            ? {
                ...item,
                title: formData.title.trim(),
                message: formData.message.trim(),
                date: formData.date,
              }
            : item,
        ),
      );
      toast.success("Announcement updated");
    } else {
      // Handle create
      setAnnouncements((prev) => [
        {
          id: `ann_${Date.now()}`,
          title: formData.title.trim(),
          message: formData.message.trim(),
          date: formData.date,
        },
        ...prev,
      ]);
      toast.success("Announcement created");
    }

    onClosePopover();
  };

  //   Handle announcement deletion with confirmation
  const onDelete = (announcement: DashboardAnnouncement) => {
    const shouldDelete = window.confirm(
      `Delete announcement \"${announcement.title}\"?`,
    );
    if (!shouldDelete) {
      return;
    }

    setAnnouncements((prev) =>
      prev.filter((item) => item.id !== announcement.id),
    );
    toast.success("Announcement deleted");
  };

  return (
    <section className="manager-shell">
      {/* Create announcement button */}
      <div className="section-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenCreate}
        >
          <Plus size={16} />
          New Announcement
        </button>
      </div>

      {/* Lists all announcements */}
      <div className="cards-grid">
        {announcements.map((announcement) => (
          <article key={announcement.id} className="manager-card">
            <p className="meta">
              {new Date(announcement.date).toLocaleDateString()}
            </p>
            <h3>{announcement.title}</h3>
            <p>{announcement.message}</p>

            <div className="card-actions">
              <button
                type="button"
                className="table-btn"
                onClick={() => onOpenEdit(announcement)}
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                type="button"
                className="table-btn danger"
                onClick={() => onDelete(announcement)}
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Simple popover element */}

      <SimplePopover
        open={isPopoverOpen}
        title={isEditing ? "Edit Announcement" : "Create Announcement"}
        submitLabel={isEditing ? "Save" : "Create"}
        onClose={onClosePopover}
        onSubmit={onSubmitForm}
      >
        <AnnouncementForm data={formData} onChange={setFormData} />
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
      `}</style>
    </section>
  );
};

export default AnnouncementsSection;
