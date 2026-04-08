
import { BookOpen, Search } from 'lucide-react'
import { getBlogs } from '../data'
import { useState } from 'react'
import { BlogCard } from '../components/cards'
import NotFoundQuery from '../components/NotFoundQuery'
interface ButtonProps {
    label : string;
    onClick: ()=> void;
    isActive: boolean;
}
const CategoryFilters = [
    {label : "All", value: ""},
    {label : "Technology", value: "technology"},
    {label : "Sustainability", value: "sustainability"},
    {label : "Workplace", value: "workplace"},
    {label : "Finance", value: "finance"},
    {label : "Operations", value: "operations"},
    {label : "Marketing", value: "marketing"},
    {label : "Healthcare", value: "healthcare"},
    {label : "Governance", value: "governance"},
    
]
const CategoryButton = ({ label, onClick, isActive }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`btn transition-all duration-200 ${
        isActive
          ? "bg-primary text-white"        // active style
          : "btn--light hover:bg-primary/10" // inactive style
      }`}
    >
      {label}
    </button>
  )
}
const Blogs = () => {
    const [searchQuery,setSearchQuery] = useState("");
    const [categoryQuery, setCategory] = useState("")
    const filtered = getBlogs({query : searchQuery, category: categoryQuery});
  return (
    <div className='w-screen'>
        <section id="blog__hero" className='py-24    shadow-lg'>
            <div className="container">
              <div id="hero__wrapper" className='flex flex-col'>
             <span className='uppercase text-primary flex gap-2'><BookOpen/> Business Insights</span>
             <h2>Latest Articles & Analysis</h2>
             <p>Explore our collection of in-depth business articles, market analysis, and industry<br/> trends from leading experts</p>

            </div>  
            </div>
        </section>
        <section className='py-24'>
            <div className="container">
                <div>
                    <div id="blog__filter" className='rounded-2xl shadow-lg flex flex-col justify-center items-center py-8 px-6 my-8 bg-white'>
                      
                        <div className="w-full max-w-2xl mx-auto mb-4">
                        <div className="relative">
                            <Search className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
                            <input
                            type="text"
                            name="query"
                            placeholder="Search by title, author, or keywords..."
                            className="w-full border border-gray-300/50 rounded-md py-4 pl-12 pr-4 outline-none focus:border-primary transition-colors"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        </div>
                        <div className='flex flex-wrap gap-3 items-center my-2'>
                            {CategoryFilters.map((category) => (
                            <CategoryButton
                            key={category.value}
                            label={category.label}
                            isActive={categoryQuery === category.value}  
                            onClick={() => setCategory(category.value)}
                            />
                        ))}
                        </div>
                        <p className='my-2 text-muted'>Showing {filtered.length} of 8 articles</p>
                    </div>
                    <div id="blog__grid" className='grid grid-cols-1 md:grid-cols-4 gap-8 items-stretch'>
                    {
                        ((filtered.length > 0) ?
                        filtered.map((blog)=>(
                             <BlogCard 
                             img={blog.image}
                             category={blog.category}
                             readTime={blog.readTime}
                             title={blog.title}
                             excerpt={blog.excerpt}
                             author={blog.author}
                             date={blog.date}
                             />
                        ))
                        :
                       <NotFoundQuery
                        query={searchQuery}
                        onClick={()=>{setSearchQuery(""); setCategory("")}}
                       />
                        ) 
                    }
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Blogs