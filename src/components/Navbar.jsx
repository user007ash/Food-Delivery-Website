import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

function Navbar() {
  return (
    <div className="w-full flex flex-wrap md:flex-nowrap justify-between items-center px-4 sm:px-8 md:px-32 pt-4 gap-3">
      {/* food icon */}
      <div className="text-2xl sm:text-3xl border-2 border-cyan-600 p-1 shadow-md hover:shadow-lg transition flex justify-center rounded-md">
        <IoFastFood className="text-cyan-700" />
      </div>

      {/* search */}
      <form
        action=""
        className="flex bg-gray-300 hover:bg-gray-200 border-cyan-700 border-2 py-2 px-1 rounded-md items-center flex-1 sm:flex-none min-w-[150px] sm:min-w-[200px] md:min-w-[288px]"
      >
        <input
          type="text"
          className="outline-none px-2 bg-transparent w-full text-cyan-900 font-semibold text-sm sm:text-base"
          placeholder="Search item"
        />
        <FaSearch className="text-xl sm:text-2xl mr-2 text-cyan-700" />
      </form>
      {/* cart */}
      <div className="text-2xl sm:text-3xl border-2 border-cyan-600 p-1 flex justify-center rounded-md shadow-md hover:shadow-lg transition">
        <FaCartShopping className="text-cyan-700" />
      </div>
    </div>
  );
}

export default Navbar;
