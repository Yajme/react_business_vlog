import { FileX } from 'lucide-react';
interface Props {
    query :string;
    onClick: ()=>void;
}
const NotFoundQuery = ({query,onClick}:Props) => {
  return (
    <div className='rounded-2xl bg-white shadow-lg py-24 flex flex-col  justify-center items-center col-span-4'>
        <FileX size={64} className='text-gray-300 mb-6'/>
        <h2>No blogs found</h2>
        <p>We could not find any articles matching "{query}"</p>
        <button
        className='btn btn--primary mt-12'
        onClick={onClick}
        >
            Clear Filters
        </button>
    </div>
  )
}

export default NotFoundQuery