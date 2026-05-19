function SearchBar(){
return(
<div className="flex justify-center mt-10" >
<div className="flex items-center w-[600px] bg-gray-100 rounded-full shadow-lg">
<input placeholder=" Search a brand or Produc..."type="text"
className="w-full px-2 outline-none bg-transparent">

</input>

  <button
          
          className="bg-blue-950 text-white px-5 py-2 rounded-full"
        >
          Search
        </button>
</div>
</div>
)
}
export default SearchBar;