
import React, { useEffect, useState } from "react";
import Heading from "../../../components/Heading";
import { BaseUrl } from "../../../Base";
import { useNavigate } from "react-router-dom";
const SubCategory = () => {
   const navigate=useNavigate();
  const [Category,setCategory]=useState([]);
  const [CategoryId,setCategoryId]=useState("")
  const [SubCategory,setSubCategory]=useState("")


  useEffect(()=>{
  fetch(BaseUrl+'Category/GetAllCategory').then(res=>res.json()).then(res=>{
setCategory(res.data)
  }).catch(e=>{
    console.log(e);
  })
  },[])

const savehandler=()=>{
  fetch(BaseUrl+'SubCategory/AddSubCategory', 
    {method:"POST",
    body:new URLSearchParams({
      CategoryId:CategoryId,
      SubCategoryName:SubCategory
  })}
  ).then(res=>res.json()).then(data=>{
    console.log(data);
    navigate("/Admin/SubCategoryList");
  }).catch(e=>console.log(e))
}


  return (
   <>
   <Heading title="Add Product SubCategory" />
   <div className="bg-white shadow w-[70%] py-4 px-4 rounded-lg">
     <label htmlFor="" className="block">Parent Category</label>
     <select name="" onChange={e=>setCategoryId(e.target.value)} id="" className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
<option value="0">None</option>
{Category.map(e=>(<option value={e.id}>{e.categoryName}</option>))}
     </select>
 <label htmlFor="" className="block mt-2">SubCategory</label>
     <input type="text" value={SubCategory} onChange={e=>setSubCategory(e.target.value)}  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product SubCategory" />

              <button onClick={savehandler} className="bg-blue-600 mt-2 text-white hover:bg-blue-800 text-2xl rounded-lg py-1 w-full px-4">Submit</button>
   </div>
   
   
   </>)};

   export default SubCategory;