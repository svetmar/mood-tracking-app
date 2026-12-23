import { useNavigate } from "react-router";
import { AuthCard, Button, FormField, AvatarUpload } from "../../components";
import styles from "./OnboardingPage.module.css";

export function OnboardingPage() {
  const navigate = useNavigate();

  function handleSubmit() {
    // TODO: добавить обработку отправленных данных
    navigate("/");
  }

  return (
    <AuthCard
      heading="Personalize your experience"
      description="Add your name and a profile picture to make Mood yours."
    >
      <div className={styles.OnboardingContent}>
        <form className={styles.OnboardingForm}>
          <div className={styles.formFields}>
            <FormField id="name" name="name" label="Name" placeholder="Jane Appleseed" required />
            <AvatarUpload
              heading="Upload Image"
              description="Max 250KB, PNG or JPEG"
            />
          </div>
          <Button
            type="submit"
            onClick={handleSubmit}
            className={styles.OnboardingButton}
          >
            Start Tracking
          </Button>
        </form>
      </div>
    </AuthCard>
  );
}
