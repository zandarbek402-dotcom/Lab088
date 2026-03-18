import { GetStaticProps } from "next";

interface AboutProps {
  builtTime: string;
}

export default function About({ builtTime }: AboutProps) {
  return (
    <main>
      <h1>About Page (SSG)</h1>
      <p>This page is built at: {builtTime}</p>
    </main>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: { builtTime: new Date().toISOString() },
    revalidate: 3600, // Optional: ISR every hour
  };
};