import Link from "next/link";
import { User } from "../page";

interface DetailUserProps {
  params: {
    id: string;
  };
}

async function getUserDetails(id: string) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  return response.json();
}

export default async function UserDetailPage({ params }: DetailUserProps) {
  const user = await getUserDetails(params.id);

  console.log(user);

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-gray-800 p-8 text-white shadow-lg">
        <h1 className="mb-6 border-b border-gray-700 pb-4 text-3xl font-bold">
          {user.name}
        </h1>
        <div className="space-y-4">
          <p>
            <strong>Email:</strong>{" "}
            <span className="text-gray-300">{user.email}</span>
          </p>
          <p>
            <strong>Telefone:</strong>{" "}
            <span className="text-gray-300">{user.phone}</span>
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a
              href={`http://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              {user.website}
            </a>
          </p>
          <p>
            <strong>Empresa:</strong>{" "}
            <span className="text-gray-300">{user?.company?.name}</span>
          </p>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="rounded-md bg-gray-600 px-6 py-2 font-semibold transition-colors hover:bg-gray-500"
          >
            Voltar ao Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
