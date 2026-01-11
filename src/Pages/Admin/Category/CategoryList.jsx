import { useState,useEffect } from "react";
import Heading from "../../../components/Heading";
import { BaseUrl } from "../../../Base";
import { data } from "react-router-dom";
const CategoryList = () => {
  const [List,setlist]=useState([]);

  const fetchdetails=()=>{
    fetch(BaseUrl+"Category/GetAllCategory").then(res=>res.json()).then(data=>{
      console.log(data)
  setlist(data.data||data);
    }).catch(data=>{

    })
  };
  useEffect(()=>{
fetchdetails();
  },[])


  return (
   <>
   <Heading title="Category List" />
   <div className="bg-white shadow w-full py-4 px-4 rounded-lg">
     <div className="mt-8">
         <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">ID</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Category Name</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Color</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Image</th>
            <th className="px-6 py-3 text-left text-gray-600 font-medium uppercase">Action</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(List) && List.length > 0 ? (
            List.map((e,index) => (
              <tr key={e.index} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4">{index+1}</td>
                <td className="px-6 py-4">{e.categoryName}</td>
                <td className="px-6 py-4">{e.color}</td>
                <td className="px-6 py-4"><img width="100px" src={`https://localhost:7110/Category/${e.image}`}/></td>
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
              <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                No Category List found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </div>

   
   </div>
   
   </>)};

   export default CategoryList;