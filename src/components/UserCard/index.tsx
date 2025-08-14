import { User } from "@/app/dashboard/page";
import Button from "../button";

interface UserCardProps {
  user: User;
  onDelete: () => void;
}

export default function UserCard({ user, onDelete }: UserCardProps) {
  return (
    <div key={user.id} className="border p-4 rounded-md">
      <h2 className="font-bold">{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.address.city}</p>
      <div className="flex flex-row gap-4 p-2">
        <Button href={`/dashboard/${user.id}`}>Ver mais</Button>
        <button
          onClick={onDelete}
          className="rounded-md bg-blue-950 px-6 py-3 font-semibold"
        >
          {" "}
          Excluir{" "}
        </button>
      </div>
    </div>
  );
}
