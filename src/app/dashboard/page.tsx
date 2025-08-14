import Button from "@/components/button";
// import ButtonDelete from "./[id]/_components/delete";
import UserList from "@/components/UserList";

export interface User {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
  };
}


async function GetUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  return response.json();
}

export default async function Dashboard() {
  const users = await GetUsers();

  return (
    <div className="flex flex-col mx-auto p-4">

      <div className="justify-between items-center mb-6">
        <h1 className="font-bold text-3xl">Dashboard de usuários</h1>
        <Button href="/dashboard/novo">Criar novo usuário</Button>
      </div>

        <UserList initialUsers={users} />
    </div>
  );
}
