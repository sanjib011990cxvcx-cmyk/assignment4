import Header from "../components/Header";
import Image from "next/image";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Home | Next.js Performance App</title>
        <meta
          name="description"
          content="Welcome to our Next.js application demonstrating Context API, Middleware protection, ISR, and performance optimization."
        />
      </Head>

      <Header />

      <div className="p-8 text-center">

        <h1 className="text-3xl font-bold text-black mb-4">
          Home Page
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          This project demonstrates key Next.js features including global state
          management using Context API, middleware-based route protection,
          optimized images using next/image, and Incremental Static
          Regeneration (ISR) for dynamic content updates.
        </p>

        <div className="flex justify-center">
          <Image
            src="/images/banner.jpg"
            alt="Home Banner"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
            priority
          />
        </div>

      </div>
    </>
  );
}