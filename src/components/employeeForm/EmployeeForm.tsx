import { useState } from "react";
import { useForm } from "react-hook-form";
import ProfilePictureUpload from "./ProfilePictureUpload";
import { type EmployeeTypes } from "../../types/employee.types";

const EmployeeForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [uploadResetKey, setUploadResetKey] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeTypes>({
    defaultValues: {
      name: "",
      designation: "",
      department: "Engineering",
      workMode: "Remote",
      email: "",
      contact: "",
      hideNumber: false,
      bio: "",
      hobbies: "",
      skills: "",
      funFact: "",
      birthday: "",
      joinedDate: "",
      languagesSpoken: "",
      profilePhoto: "",
    },
  });

  const toggleModal = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  };

  const onSubmit = (values: EmployeeTypes) => {
    const structuredData = {
      id: `emp_${Date.now()}`,
      profilePhoto: values.profilePhoto,
      name: values.name,
      designation: values.designation,
      department: values.department,
      workMode: values.workMode,
      email: values.email,
      contact: values.contact,
      hideNumber: values.hideNumber,
      bio: values.bio,
      hobbies: values.hobbies,
      skills: values.skills,
      funFact: values.funFact,
      birthday: values.birthday,
      joinedDate: values.joinedDate,
      languagesSpoken: values.languagesSpoken,
    };

    console.log("Employee form payload:", structuredData);
    alert("Form submitted. Check console for structured payload.");
    reset();
    setUploadResetKey((prev) => prev + 1);
    toggleModal();
  };

  return (
    <>
      <button onClick={toggleModal} className="btn-join">
        Join DROP
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={toggleModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Join the Team</h2>
              <button className="btn-close" onClick={toggleModal}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="employee-form">
              <div className="form-span-3">
                <ProfilePictureUpload
                  resetKey={uploadResetKey}
                  onUploadComplete={(url) =>
                    setValue("profilePhoto", url, { shouldValidate: false })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  {...register("name", {
                    required: "Name is required",
                  })}
                  placeholder="e.g. John Doe"
                />
                {errors.name && (
                  <p className="field-error">{errors.name.message}</p>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="designation">Designation</label>
                  <input
                    type="text"
                    id="designation"
                    {...register("designation", {
                      required: "Designation is required",
                    })}
                    placeholder="e.g. Frontend Engineer"
                  />
                  {errors.designation && (
                    <p className="field-error">{errors.designation.message}</p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="department">Department</label>
                  <select
                    id="department"
                    {...register("department", {
                      required: "Department is required",
                    })}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Design">Design</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Analytics">Analytics</option>
                    <option value="HR / Ops">HR / Ops</option>
                  </select>
                  {errors.department && (
                    <p className="field-error">{errors.department.message}</p>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="workMode">Work Mode</label>
                  <select id="workMode" {...register("workMode")}>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Work Email</label>
                  <input
                    type="email"
                    id="email"
                    {...register("email")}
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact">Contact Number</label>
                  <input
                    id="contact"
                    type="text"
                    {...register("contact")}
                    placeholder="+91-9876543210"
                  />
                </div>

                <div className="form-group checkbox-group">
                  <input
                    id="hideNumber"
                    type="checkbox"
                    {...register("hideNumber")}
                  />
                  <label htmlFor="hideNumber">Hide Mobile Number</label>
                </div>
              </div>

              <div className="form-group form-span-3">
                <label htmlFor="bio">Short Bio</label>
                <textarea
                  id="bio"
                  rows={3}
                  {...register("bio")}
                  placeholder="Tell us a bit about what you do..."
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="skills">Skills (comma-separated)</label>
                <input
                  id="skills"
                  type="text"
                  {...register("skills")}
                  placeholder="React, TypeScript, Figma"
                />
              </div>

              <div className="form-group">
                <label htmlFor="hobbies">Hobbies (comma-separated)</label>
                <input
                  id="hobbies"
                  type="text"
                  {...register("hobbies")}
                  placeholder="Reading, Travel, Chess"
                />
              </div>

              <div className="form-group">
                <label htmlFor="languagesSpoken">
                  Languages Spoken (comma-separated)
                </label>
                <input
                  id="languagesSpoken"
                  type="text"
                  {...register("languagesSpoken")}
                  placeholder="English, Hindi"
                />
              </div>

              <div className="form-group">
                <label htmlFor="funFact">Fun Fact</label>
                <textarea
                  id="funFact"
                  rows={2}
                  {...register("funFact")}
                  placeholder="Something unique about you"
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="birthday">Birthday</label>
                  <input id="birthday" type="date" {...register("birthday")} />
                </div>

                <div className="form-group">
                  <label htmlFor="joinedDate">Joined Date</label>
                  <input
                    id="joinedDate"
                    type="date"
                    {...register("joinedDate")}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={toggleModal}
                  className="btn-cancel"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-submit"
                  disabled={isSubmitting}
                >
                  Submit Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .btn-join {
          background: white;
          color: var(--color-text-heading);
          border: 1px solid rgba(0, 0, 0, 0.12);
          padding: 0.55rem 1rem;
          border-radius: var(--radius-pill);
          font-family: var(--font-paragraph);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          letter-spacing: 0.01em;
          transition: transform 0.2s ease, border-color 0.2s ease,
            background-color 0.2s ease;
        }

        .btn-join:hover {
          background: var(--color-bg-hover);
          border-color: rgba(0, 0, 0, 0.2);
          transform: translateY(-1px);
        }

        .btn-join:focus-visible {
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.15);
        }

        .btn-join:active {
          transform: translateY(0);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(45, 27, 14, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
        }

        .modal-content {
          background: white;
          width: 80vw;
          height: 80vh;
          max-width: 1280px;
          max-height: 920px;
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-5);
        }

        .modal-header h2 {
          font-size: 1.5rem;
          margin: 0;
        }

        .btn-close {
          background: none;
          border: none;
          font-size: 2rem;
          color: var(--color-text-muted);
          cursor: pointer;
          padding: 0;
          line-height: 1;
        }

        .employee-form {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--space-4);
          flex: 1;
          overflow-y: auto;
          padding-right: var(--space-1);
          align-items: start;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-row {
          display: contents;
        }

        .form-span-3 {
          grid-column: 1 / -1;
        }

        @media (max-width: 1024px) {
          .modal-content {
            width: 90vw;
            height: 85vh;
          }
          .employee-form {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .form-span-3 {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 640px) {
          .modal-overlay {
            padding: 0;
          }
          .modal-content {
            width: 100%;
            height: 100%;
            max-height: 100vh;
            border-radius: 0;
            padding: var(--space-4);
          }
          .modal-header {
            margin-bottom: var(--space-4);
          }
          .employee-form {
            grid-template-columns: 1fr;
            padding-right: 0;
          }
          .checkbox-group {
            margin-top: 0;
          }
          .form-actions {
            flex-direction: column-reverse;
            margin-top: var(--space-4);
          }
          .btn-submit, .btn-cancel {
            width: 100%;
            padding: 0.875rem;
          }
        }

        .checkbox-group {
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }

        .checkbox-group input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: var(--color-primary-orange);
        }

        .profile-upload {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .upload-preview {
          width: 84px;
          height: 84px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--color-bg-hover);
        }

        .upload-status {
          margin: 0;
          color: var(--color-text-muted);
          font-size: 0.85rem;
        }

        .field-error {
          margin: 0;
          color: var(--color-accent-pink);
          font-size: 0.82rem;
        }

        label {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--color-text-heading);
        }

        input, select, textarea {
          padding: 0.75rem;
          border: 1px solid rgba(164, 107, 75, 0.2);
          border-radius: var(--radius-md);
          font-family: var(--font-paragraph);
          font-size: 0.95rem;
          transition: border-color 0.2s ease;
        }

        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--color-primary-orange);
          box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-3);
          margin-top: var(--space-2);
          grid-column: 1 / -1;
        }

        .btn-cancel {
          background: none;
          border: none;
          color: var(--color-text-muted);
          font-weight: 600;
          cursor: pointer;
        }

        .btn-submit {
          background: var(--color-text-heading);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .btn-submit:hover {
          background: #4a2e1e;
        }

        .btn-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
      `}</style>
    </>
  );
};

export default EmployeeForm;
