import Header from "../components/Header";
import { useEffect, useState } from "react";

export default function News({ articles, lastUpdated }) {

  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date(lastUpdated).toLocaleTimeString());
  }, [lastUpdated]);

  return (
    <>
      <Header />

      <div className="max-w-5xl mx-auto p-8">

        <h1 className="text-3xl font-bold mb-4">Latest News</h1>

        <p className="text-gray-500 mb-6">
          Last Updated: {time}
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {articles.map((article) => (
            <div
              key={article.id}
              className="border rounded-lg p-4 shadow"
            >
              <h2 className="text-lg font-semibold mb-2">
                {article.title}
              </h2>

              <p className="text-gray-600">
                {article.body}
              </p>
            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export async function getStaticProps() {

  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

  const articles = await res.json();

  return {
    props: {
      articles,
      lastUpdated: new Date().toISOString(),
    },
    revalidate: 10,
  };
}