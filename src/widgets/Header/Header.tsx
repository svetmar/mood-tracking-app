import styles from "./Header.module.css";
import { Logo, UserMenu, Greeting, Button } from "../../components";

type HeaderProps = {
  isMoodLogged: boolean;
  onMoodLog?: () => void;
};

export function Header({ isMoodLogged, onMoodLog }: HeaderProps) {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.navBarContainer}>
        <Logo />
        <UserMenu />
      </div>
      <Greeting />
      {!isMoodLogged && (
        <div className={styles.buttonContainer}>
          <Button onClick={onMoodLog}>Log today's mood</Button>
        </div>
      )}
    </div>
  );
}
