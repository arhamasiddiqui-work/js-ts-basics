// import axios,{AxiosResponse} from'axios';

interface Todo {
    userId: number;
    id:number;
    title:string;
    completed:boolean
}; 

// const fetchData=async()=>{
//     try {
//       const response:AxiosResponse<Todo>=await axios.get
//        ('https://jsonplaceholder.typicode.com/todos/1');
//        console.log('Todo',response.data);
//     } catch (error:any) {
//         if(axios.isAxiosError(error)){
//             console.log('Axios Error',error.message)
//         }
//     }
// }

const fetchRequest=async()=>{
    try {
        const response = await fetch(
        ('https://jsonplaceholder.typicode.com/todos/1')
        ); 
    if(!response.ok)
    {throw new Error(`HTTP error ${response.status}`)}
    const data:Todo=await response.json()
    } catch (error) { }
}
