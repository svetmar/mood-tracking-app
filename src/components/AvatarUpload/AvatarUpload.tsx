import { useEffect, useState } from "react";
import styles from "./AvatarUpload.module.css";
import { Avatar } from "../";
import { Info as InfoIcon } from "../icons";

export type AvatarUploadProps = {
  heading: string;
  description?: string;
};

export function AvatarUpload({ heading, description }: AvatarUploadProps) {
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  useEffect(() => {
    if (!previewURL) return;
    URL.revokeObjectURL(previewURL);
  }, [previewURL]);

  function handleInputFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setErrorMessage("Unsupported file type. Please upload a PNG or JPEG");
      event.currentTarget.value = "";
      return;
    }
    if (file.size > 250 * 1024) {
      setErrorMessage("File is too large. Maximum size is 250KB.");
      event.currentTarget.value = "";
      return;
    }

    setErrorMessage(null);
    setPreviewURL(URL.createObjectURL(file));
  }

  return (
    <div className={styles.avatarUploadContainer}>
      <Avatar src={previewURL} size={64} />
      <div className={styles.uploadContent}>
        <div className={styles.uploadContentText}>
          <p className={styles.uploadContentHeading}>{heading}</p>
          <p className={styles.uploadContentDescription}>{description}</p>
        </div>
        <div className={styles.uploadContentButton}>
          <input
            type="file"
            id="avatarupload"
            className={styles.fileInput}
            onChange={handleInputFileChange}
            accept="image/png,image/jpeg"
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? "avatar-upload-error" : undefined}
          />
          <label htmlFor="avatarupload" className={styles.uploadbutton}>
            Upload
          </label>
          {errorMessage && (
            <div className={styles.errorMessageContainer}>
              <InfoIcon aria-hidden="true" />
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
