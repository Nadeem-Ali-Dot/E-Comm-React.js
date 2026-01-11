import Heading from "../../../components/Heading";

const ProductUpload = () => 
   (
   <>
   <Heading title="Product Upload" />
   <div className="bg-white shadow w-full py-4 px-4 rounded-lg">
    <h3 className="text-2xl mb-4">Basic Information</h3>
     <label htmlFor="" className="block">Product Name</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Category" />
     <label htmlFor="" className="block mt-2">Description</label>
     <textarea   className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" > </textarea>
              <div className="grid grid-cols-3 gap-4">
                <div>
     <label htmlFor="" className="block mt-2">Category</label>
     
    <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
                          </div>
                          <div>
  <label htmlFor="" className="block mt-2">Sub Category</label>
     <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
                          </div>
                           <div>
              <label htmlFor="" className="block mt-2">Price</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
              </div>
                           <div>
                <label htmlFor="" className="block mt-2">Old Price</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
              </div>
                           <div>
 <label htmlFor="" className="block mt-2">Is Featured</label>
     <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
</div>
                           <div>
               <label htmlFor="" className="block mt-2">Product Stock</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
              </div>
                           <div>
            <label htmlFor="" className="block mt-2">Brand</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
              </div>
                           <div>
                          <label htmlFor="" className="block mt-2">Discount</label>
     <input type="text"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
</div>
                           <div>
                          <label htmlFor="" className="block mt-2">Product RAMs </label>
                          <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
   </div>
                           <div>
  <label htmlFor="" className="block mt-2">Product  Weight</label>
                          <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
                          </div>
                           <div>
  <label htmlFor="" className="block mt-2">Product Size </label>
                          <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
</div>
                           <div>
  <label htmlFor="" className="block mt-2">Ratings </label>
                          <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
</div>
                           <div>
  <label htmlFor="" className="block mt-2">Location </label>
                          <select  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >

                          </select>
                          </div>
                           <div>
          <label htmlFor="" className="block mt-2">Pictures </label>
                           <input type="file"  className="border rounded w-full py-4 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter product Color" />
</div>
</div>
              <button className="bg-blue-600 mt-2 text-white hover:bg-blue-800 text-2xl rounded-lg py-1 w-full px-4">Submit</button>
   </div>
   
   
   </>);

   export default ProductUpload;