import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

function Navbar() {
  return (
    <div className="h-[60px] w-full flex justify-between items-center px-6 ">
      {/* food icon */}
      <div className="text-2xl border-2 border-cyan-600 p-1 shadow-xl flex justify-center shadow-cyan-100 rounded-md">
        <IoFastFood className="text-cyan-700" />
      </div>

      {/* search */}
      <form
        action=""
        className="flex bg-gray-300 border-cyan-700 border-2 py-2 px-1 rounded-md items-center"
      >
        <input
          type="text"
          className="outline-none px-2 bg-transparent text-cyan-900 font-semibold"
          placeholder="Search item"
        />
        <FaSearch className="text-xl mr-2 text-cyan-700" />
      </form>

      {/* cart */}
      <div className="text-2xl border-2 border-cyan-600 p-1 shadow-xl flex justify-center shadow-cyan-100 rounded-md">
        <FaCartShopping className="text-cyan-700" />
      </div>
    </div>
  );
}

export default Navbar;
