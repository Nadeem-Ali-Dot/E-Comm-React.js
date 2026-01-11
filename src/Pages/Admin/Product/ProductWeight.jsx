import Heading from "../../../components/Heading";
import { useState,useEffect } from "react";
import { BaseUrl } from "../../../Base";
const ProductWeight =()=>{
const [name, setName] = useState("");
    const [List,setlist] =useState([])
   const handlerclick=(e)=>{
      e.preventDefault();
  fetch(`${BaseUrl}ProductWeight/AddProductWeight`, {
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
      fetch(`${BaseUrl}ProductWeight/GetAllProductWeight`
  
    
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
    
  fetch(`${BaseUrl}ProductWeight/DeleteProductWeight?Id=${id}`,{method:"DELETE",}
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
  
  return  (
    <>
    <Heading title="Add Product Weight"/>
     <div className="bg-white shadow w-[70%] py-4 px-4 rounded-lg">
     <label htmlFor="" className="block">Product Weight</label>
     <input type="text"  value={name} onChange={(e)=>setName(e.target.value)} className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Weight" />
     
              <button onClick={handlerclick} className="bg-blue-600 mt-2 text-white hover:bg-blue-800 text-2xl rounded-lg py-1 w-full px-4">Submit</button>
   </div>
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
    </>)
}
export default ProductWeight;