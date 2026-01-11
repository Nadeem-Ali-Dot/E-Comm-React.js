import Heading from "../../../components/Heading";
import { useState,useEffect } from "react";
import { BaseUrl } from "../../../Base";
const ProductSize = () => {

 
    const [name, setName] = useState("");
    const [List,setlist] =useState([])
   const handlerclick=(e)=>{
      e.preventDefault();
  fetch(`${BaseUrl}ProductSize/AddProductSize`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      Id: '1',
      Name: name
    })
  })  .then((response) => response.json())
      .then((data) => {
          console.log(data);
          if(data.statusCode==200){
              alert(data.message)
          fetchdetails();
          }else{
           alert(data.errors.Name)
          }
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }
  


  const fetchdetails=()=>{
      fetch(`${BaseUrl}ProductSize/GetAllProductSize`
  
    
  )  .then((response) => response.json())
      .then((data) => {
          setlist(data.data ?? data)
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  
  
  }
  


  useEffect(()=>{
  fetchdetails();}
,[]);
  
  
  const deletehandel=(id)=>{
    
  fetch(`${BaseUrl}ProductSize/DeleteProductSize?Id=${id}`,{method:"DELETE",}
  )  .then((response) => response.json())
      .then((data) => {
          if(data.statusCode==200){
              alert(data.message);
              setlist((pre)=>pre.filter(e=>e.id!=id));
          }else{
              alert(data.response);
          }
    
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }
  
  

  return (  
    <>
    <Heading title="Add Product Size"/>
      <div className="bg-white shadow-2xl rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Add Product Size</h2>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 text-xl font-bold mb-2" htmlFor="size">
             Product Size
            </label>
            <input
              type="text"
              id="size" onChange={(e)=>setName(e.target.value)}
              className="border rounded w-1/2 py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product size"
            />
          </div>
          <button onClick={handlerclick}
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Add Size
          </button>
        </form>
        <div className="mt-8">
         <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">ID</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Name</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Action</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(List) && List.length > 0 ? (
            List.map((e,index) => (
              <tr key={e.index} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4">{index+1}</td>
                <td className="px-6 py-4">{e.name}</td>
                <td className="px-6 py-4"> <button
  onClick={() => deletehandel(e.id)}
  className="text-red-500 hover:text-red-700"
>
  Delete
</button> </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={2} className="px-6 py-4 text-center text-gray-500">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </div>
      </div>
    </>

  );
}   
export default ProductSize;