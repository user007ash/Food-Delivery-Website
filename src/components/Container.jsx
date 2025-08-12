import { categories } from "../Catergory";

function Container() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4 px-4 sm:px-8 py-8 text-cyan-700">
      {categories.map(({ id, name, image }) => (
        <div
          key={id}
          className="flex flex-col items-center justify-center border rounded-lg shadow-md hover:shadow-lg transition hover:bg-cyan-800 hover:text-gray-300 h-24 sm:h-28 lg:h-24 xl:h-20"
        >
          <div className="text-2xl sm:text-3xl mb-2">{image}</div>
          <h1 className="text-xs sm:text-sm md:text-base font-medium text-center">{name}</h1>
        </div>
      ))}
    </div>
  );
}

export default Container;
