import { useEffect, useMemo, useState } from "react";
import { Container, ErrorState } from "../../components";
import { Header, Dashboard } from "../../widgets";
import type { AppData } from "../../types";
import { getRandomQuote } from "./utils";
import { ClipLoader } from "react-spinners";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>("");

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error("Failed to load data");
        }
        const result: AppData = await response.json();
        setData(result);
      } catch (error) {
        console.error(error);
        setError("Something went wrong");
      }
    }
    void loadData();
  }, []);

  const latestEntry = data?.moodEntries.at(-1);
  const isMoodLogged = latestEntry
    ? new Date(latestEntry.createdAt).toDateString() ===
      new Date().toDateString()
    : false;
  const moodQuote = useMemo(() => {
    if (!latestEntry || !isMoodLogged || !data) {
      return "";
    }
    return getRandomQuote(data.moodQuotes, latestEntry.mood);
  }, [latestEntry, isMoodLogged, data]);

  if (error) {
    return <ErrorState errorMessage={error} />;
  }
  if (!data) {
    return (
      <div className={styles.loaderContainer}>
        <ClipLoader color="var(--color-accent)" size={40} />
      </div>
    );
  }

  return (
    <Container>
      <Header isMoodLogged={isMoodLogged} />
      <Dashboard
        entries={data.moodEntries}
        quote={moodQuote}
        isMoodLogged={isMoodLogged}
      />
    </Container>
  );
}
