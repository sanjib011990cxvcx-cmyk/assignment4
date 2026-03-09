import Head from "next/head";
import { useRouter } from "next/router";

export default function Dashboard() {

  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/login");
  };

  return (

    <>
    <Head>
        <title>Dashboard | Next.js Performance App</title>
        <meta
          name="description"
          content="Welcome to our Next.js application demonstrating Context API, Middleware protection, ISR, and performance optimization."
        />

        <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">

        <h1 className="text-xl font-bold text-gray-800">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>

      </header>


      {/* Dashboard Content */}
      <div className="p-8 grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Users</h3>
          <p className="text-3xl font-bold mt-2">120</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Orders</h3>
          <p className="text-3xl font-bold mt-2">85</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Revenue</h3>
          <p className="text-3xl font-bold mt-2">₹4,200</p>
        </div>

      </div>

    </div>
      </Head>
    
    </>
    
  );
}