'use client';

import React, { useState } from "react";
import UserCard from "../UserCard";
import { User } from "@/app/dashboard/page";

interface Users {
  initialUsers: User[];
}

const UserList: React.FC<Users> = ({ initialUsers }) => {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const handleDeleteUser = (userId: number) => {
    setUsers(currentUsers => currentUsers.filter(user => user.id !== userId));
  };

  return (
    <div className="grid gap-4">
      {users.map((user: any) => (
        <UserCard
          key={user.id}
          user={user}
          onDelete={() => handleDeleteUser(user.id)}
        />
      ))}
    </div>
  );
};

export default UserList;
