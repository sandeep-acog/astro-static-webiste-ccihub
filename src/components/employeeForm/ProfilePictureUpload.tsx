import { useEffect, useState, type ChangeEvent } from "react";
import { UserCircle2 } from "lucide-react";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

// mock upload function 
const uploadProfilePicture = async (file: File): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return URL.createObjectURL(file);
};

type ProfilePictureUploadProps = {
  onUploadComplete: (url: string) => void;
  resetKey?: number;
};

const ProfilePictureUpload = ({
  onUploadComplete,
  resetKey = 0,
}: ProfilePictureUploadProps) => {
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setPreviewUrl("");
    setError("");
  }, [resetKey]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    // Validate max file size (5 MB).
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("File size must be 5 MB or less.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    setError("");
    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);

    try {
      setIsUploading(true);
      const uploadedUrl = await uploadProfilePicture(file);
      onUploadComplete(uploadedUrl);
    } catch {
      setError("Unable to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="profile-upload">
      <span className="upload-label">
        <UserCircle2 className="upload-label-icon" aria-hidden="true" />
        Profile Picture
      </span>

      <div className="upload-controls">
        <label htmlFor="profilePhoto" className="upload-button">
          <UserCircle2 className="upload-btn-icon" aria-hidden="true" />
          Choose Image
        </label>
        <input
          id="profilePhoto"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
        />

        {previewUrl && (
          <img
            src={previewUrl}
            alt="Selected profile preview"
            className="upload-preview"
          />
        )}
      </div>

      {isUploading && <p className="upload-status">Uploading image...</p>}
      {error && <p className="field-error">{error}</p>}

      <style>{`
        .profile-upload {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-width: 320px;
        }

        .upload-label {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 600;
          color: var(--color-text-heading);
        }

        .upload-label-icon {
          width: 18px;
          height: 18px;
          color: var(--color-text-muted);
        }

        .upload-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .upload-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--color-bg-page);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-heading);
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .upload-button:hover {
          background: var(--color-bg-hover);
          border-color: rgba(0, 0, 0, 0.2);
        }

        .upload-btn-icon {
          width: 16px;
          height: 16px;
          color: var(--color-text-muted);
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
      `}</style>
    </div>
  );
};

export default ProfilePictureUpload;
