import Button from "@/components/button";

export default function Home() {
  return (
   <div className=" flex flex-col gap-6 p-10 items-center">
    <h1 className="font-bold text-3xl">Seja bem vindo!</h1>
    <Button href="/dashboard"> Acessar Dashboard </Button>
   </div>
  );
}
