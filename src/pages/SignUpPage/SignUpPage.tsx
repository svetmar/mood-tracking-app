import { Link } from "react-router-dom";
import { AuthCard, Button, FormField } from "../../components";
import styles from "./SignUpPage.module.css";

export function SignUpPage() {
  return (
    <AuthCard
      heading="Create an account"
      description="Join to track your daily mood and sleep with ease."
    >
      <div className={styles.signUpContent}>
        <form className={styles.signUpForm}>
          <div className={styles.formFields}>
            <FormField id="email" name="email" label="Email address" placeholder="name@mail.com" type="email" required />
            <FormField id="password" name="password" label="Password" type="password" required />
          </div>
          <Button type="submit" className={styles.signUpButton}>
            Sign Up
          </Button>
        </form>
        <footer className={styles.signUpPageFooter}>
          Already got an account?{" "}
          <Link to="/login" className={styles.signUpPageLink}>
            Log in.
          </Link>
        </footer>
      </div>
    </AuthCard>
  );
}
