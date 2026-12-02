import { FaSpinner } from "react-icons/fa";

export default function ProductsLoading() {
  return (
    <div className="flex justify-center items-center min-h-[300px]">
      <FaSpinner className="text-green-600 text-4xl animate-spin" />
    </div>
  );
}