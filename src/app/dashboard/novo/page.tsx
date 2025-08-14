'use client';

import { useRouter } from 'next/navigation';
import { FormEvent } from 'react';

export default function NewUserPage() {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 

    const formData = new FormData(event.currentTarget);
    const newUser = {
      name: formData.get('name'),
      email: formData.get('email'),
      city: formData.get('city'),
      phone: formData.get('phone'),
    };

    console.log("Novo usuário submetido:", newUser);
    
    alert('Usuário criado (no console)! Redirecionando...');

    router.push('/dashboard');
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold text-white">Criar Novo Usuário</h1>
        <form onSubmit={handleSubmit} className="space-y-6 rounded-lg bg-gray-800 p-8">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nome</label>
            <input type="text" name="name" id="name" required className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm p-2" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
            <input type="email" name="email" id="email" required className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm p-2" />
          </div>
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-300">Cidade</label>
            <input type="text" name="city" id="city" required className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm p-2" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Telefone</label>
            <input type="tel" name="phone" id="phone" required className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm p-2" />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="rounded-md bg-cyan-600 px-6 py-2 font-semibold text-white">
              Salvar Usuário
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}