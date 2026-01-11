import { useState } from "react";
import Heading from "../../../components/Heading";
import { useNavigate } from "react-router-dom";
const Category = () => {
const navigate = useNavigate();
  const [Name,setName] = useState('');
  const [Color,setColor] = useState('');
  const [Image,setImage] = useState(null);

   const formData = new FormData();
  formData.append("CategoryName", Name);
  formData.append("Color", Color);
  formData.append("Image", Image);
  const savehandler=()=>{
 fetch("https://localhost:7110/api/Category/AddCategory", {
    method: "POST",
    body: formData, 
  })
    .then(res => res.json())
    .then(data => { 
      
      navigate("/Admin/CategoryList")
      console.log("Success:", data)})
    .catch(err => console.error(err));

  }





  return  (
   <>
   <Heading title="Add Product Category" />
   <div className="bg-white shadow w-[70%] py-4 px-4 rounded-lg">
     <label htmlFor="" className="block">Category Name</label>
     <input type="text" value={Name} onChange={e=>setName(e.target.value)}  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Category" />
     <label htmlFor="" className="block mt-2">Color</label>
     <input type="text"  value={Color} onChange={e=>setColor(e.target.value)} className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
     <label htmlFor="" className="block mt-2">Media</label>
     <input type="file" accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />

              <button onClick={savehandler} className="bg-blue-600 mt-2 text-white hover:bg-blue-800 text-2xl rounded-lg py-1 w-full px-4">Submit</button>
   </div>
   
   
   </>)};

   export default Category;