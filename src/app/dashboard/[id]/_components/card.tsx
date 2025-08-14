// import { UserProps } from "../page";

// export async function UserCard({ id }: { id: string  }){


//     await new Promise(resolve => setTimeout(resolve, 4000))
    
//       const response = await fetch(`https://jsonplaceholder.typicode.com/users${id}`);
//       const data: UserProps = await response.json()

//     return (
//         <div>
//             <h2>{data.name}</h2>
//             <h2>{data.email}</h2>
//             <h2>{data.phone}</h2>
//             <h2>{data.website}</h2>
//             <h2>{data.company}</h2>
//         </div>
//     )
// }