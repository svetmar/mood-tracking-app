import { Link } from "react-router-dom";
import { AuthCard, Button, FormField } from "../../components";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  return (
    <AuthCard
      heading="Welcome back!"
      description="Log in to continue tracking your mood and sleep."
    >
      <div className={styles.logInContent}>
        <form className={styles.logInForm}>
          <div className={styles.formFields}>
            <FormField id="email" name="email" label="Email address" placeholder="name@mail.com" type="email" required />
            <FormField id="password" name="password" label="Password" type="password" required />
          </div>
          <Button type="submit" className={styles.logInButton}>
            Log In
          </Button>
        </form>
        <footer className={styles.logInPageFooter}>
          Haven't got an account?{" "}
          <Link to="/signup" className={styles.logInPageLink}>
            Sign up.
          </Link>
        </footer>
      </div>
    </AuthCard>
  );
}
