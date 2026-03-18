import { GetServerSideProps } from "next";

interface AboutSSRProps {
  fetchTime: string;
}

export default function AboutSSR({ fetchTime }: AboutSSRProps) {
  return (
    <main>
      <h1>About Page (SSR)</h1>
      <p>Data fetched at: {fetchTime}</p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: { fetchTime: new Date().toISOString() },
  };
};