import errorImage from "../../assets/Error.png";
import styles from "./ErrorState.module.css";

export type ErrorStateProps = {
  errorMessage: string;
};

export function ErrorState({ errorMessage }: ErrorStateProps) {
  return (
    <div className={styles.errorContainer}>
      <img src={errorImage} alt="" role="alert" />
      <p>{errorMessage}</p>
      <p>Please reload the page to try again.</p>
    </div>
  );
}
