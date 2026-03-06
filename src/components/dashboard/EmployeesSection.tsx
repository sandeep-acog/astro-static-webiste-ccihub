import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  dashboardEmployeesMock,
  type DashboardEmployee,
} from "../../data/dashboardMock";

const EmployeesSection = () => {
  const [employees, setEmployees] = useState<DashboardEmployee[]>(
    dashboardEmployeesMock,
  );

  //   handle remove employee with confirmation
  const onRemove = (employee: DashboardEmployee) => {
    const shouldRemove = window.confirm(
      `Remove ${employee.name} from this list?`,
    );
    if (!shouldRemove) {
      return;
    }

    setEmployees((prev) => prev.filter((item) => item.id !== employee.id));
    toast.success(`${employee.name} removed`);
  };

  //   Toggle spotlight status of an employee
  const onToggleSpotlight = (employee: DashboardEmployee) => {
    setEmployees((prev) =>
      prev.map((item) =>
        item.id === employee.id
          ? { ...item, isSpotlight: !item.isSpotlight }
          : item,
      ),
    );

    toast.success(
      employee.isSpotlight
        ? `${employee.name} removed from spotlight`
        : `${employee.name} marked as spotlight`,
    );
  };

  return (
    <section className="table-shell">
      <div className="table-head">
        <h2>All Employees</h2>
        <span>{employees.length} records</span>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Mode</th>
              <th>Spotlight</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td className="employee-name">{employee.name}</td>
                <td>{employee.designation}</td>
                <td>{employee.department}</td>
                <td>{employee.workMode}</td>
                <td>
                  <span
                    className={`pill ${employee.isSpotlight ? "is-spotlight" : ""}`}
                  >
                    {employee.isSpotlight ? "Spotlight" : "No"}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    {/* toogle spotlight */}
                    <button
                      type="button"
                      className="table-btn"
                      onClick={() => onToggleSpotlight(employee)}
                    >
                      <Star size={14} />
                      {employee.isSpotlight ? "Unspotlight" : "Spotlight"}
                    </button>

                    {/* Remove employee */}
                    <button
                      type="button"
                      className="table-btn danger"
                      onClick={() => onRemove(employee)}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-shell {
          background: var(--color-bg-modal);
          border: var(--border-subtle);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-soft);
          overflow: hidden;
        }

        .table-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-3);
          border-bottom: var(--border-subtle);
          padding: var(--space-4);
        }

        .table-head h2 {
          margin: 0;
          font-size: 1.1rem;
        }

        .table-head span {
          font-size: 0.85rem;
          color: var(--color-text-muted);
          font-weight: 600;
        }

        .table-scroll {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 860px;
        }

        th,
        td {
          text-align: left;
          padding: 0.85rem 1rem;
          border-bottom: var(--border-subtle);
          vertical-align: middle;
        }

        th {
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }

        td {
          color: var(--color-text-body);
          font-size: 0.92rem;
        }

        .employee-name {
          font-weight: 700;
          color: var(--color-text-heading);
        }

        .pill {
          display: inline-flex;
          border-radius: var(--radius-pill);
          padding: 0.2rem 0.7rem;
          font-size: 0.75rem;
          border: var(--border-subtle);
          background: var(--color-bg-page);
          color: var(--color-text-muted);
          font-weight: 700;
        }

        .pill.is-spotlight {
          background: rgba(255, 209, 102, 0.3);
          color: #8a5200;
        }

        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .table-btn {
          border: var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0.4rem 0.65rem;
          background: var(--color-bg-page);
          color: var(--color-text-heading);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-weight: 700;
          font-size: 0.78rem;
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

export default EmployeesSection;
