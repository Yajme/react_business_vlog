import { TrendingUp,Award } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { getFeaturedBlogs,getFeaturedBusiness,getBusinessNotFeatured } from '../data';
import { BusinessCard, FeaturedBlogsCard } from '../components/cards';
const Home = () => {
    const featuredBlogs = getFeaturedBlogs();
    const featuredBusiness = getFeaturedBusiness();
    const topPerformers = getBusinessNotFeatured();
  return (
    <div id="home" className='w-screen'>
        {/* Sections */}
        <section className="py-40 bg-primary text-white">
            <div className="container">
                <div id="hero__wrapper" className=''>
                <span id="hero__badge" className='flex gap-2 uppercase text-white/90'>
                    <TrendingUp />
                    <small>top business insights </small>
                </span>
                <h1 className='text-7xl tracking-tight mb-8'>Discover Industry Leaders <br/> & Market Trends</h1>
                <p className='text-2xl leading-8 mb-8'>
                    Explore in-depth analysis of Fortune 500 companies, emerging startups,and  <br/>the strategies driving global business success.
                </p>
                <div className='flex gap-3'>
                   <NavLink to="/blogs" className="btn btn--light">
                    Read Articles &rarr;
                   </NavLink>
                   <NavLink to="/contact" className="btn btn--transparent">
                    Get in Touch
                   </NavLink>
                </div>
                </div>
            </div>
        </section>
        <section id='featuredBlogs' className='py-16 bg-white'>
        <div className="container">
            <div id="featured__header" className='flex gap-3 items-center'>
                <span className='text-gold'><Award size={32} /></span>
                 <h3>Featured Stories</h3> 
            </div>
            <div id="featured__wrapper" className='my-12 grid grid-cols-1 gap-8'>
                {featuredBlogs.map((blog)=>(
                        <FeaturedBlogsCard 
                        img={blog.image}
                        category={blog.category}
                        readTime={blog.readTime}
                        title={blog.title}
                        excerpt={blog.excerpt}
                        author={blog.author}
                        authorRole={blog.authorRole}
                        />
                ))}
            </div>
        </div>
        </section>
        <section id="featuredBusiness" className='py-16 bg-white'>
                <div className="container">
                    <div id="featuredBusiness__wrapper">
                        <div id="featuredBusiness__header" className='text-center'>
                            <h2>Featured Business</h2>
                            <p>Leading companies shaping industries and driving innovation across sectors</p>
                        </div>
                        <div id="featuredBusiness__grid" 
                        className='grid grid-cols-1 md:grid-cols-3 gap-16 my-12'>
                            {featuredBusiness.map((business)=>(
                                <BusinessCard 
                                isFeatured={business.featured}
                                name={business.name}
                                category={business.category}
                                description={business.description}
                                revenue={business.revenue}
                                employees={business.employees}
                                location={business.location}
                                image={business.image}
                                />
                            ))}
                        </div>
                        <div className='flex justify-center items-center'>
                            <a href="#" className='text-center text-primary font-semibold'>View All Businesses &rarr;</a>
                        </div>
                    </div>
                </div>
        </section>
        <section id="topPerformers" className='py-16 bg-white'>
            <div className="container">
                <h2 className='text-center'>More Top Performers</h2>
               <div id="topPerformers__grid" className="grid grid-cols-1 md:grid-cols-3 gap-16 my-12">
                {
                    topPerformers.map((business)=>(
                        <BusinessCard 
                                isFeatured={business.featured}
                                name={business.name}
                                category={business.category}
                                description={business.description}
                                revenue={business.revenue}
                                employees={business.employees}
                                location={business.location}
                                image={business.image}
                                />
                    ))
                }
               </div>
            </div>
        </section>
        <section id="cta" className='py-16 text-center bg-linear-to-r from-primary to-purple-500 text-white'>
            <div className="container">
                <h1 className='mb-2'>Stay Ahead of the Curve</h1>
                <p className='mb-8 '>Get weekly insights on market trends, business strategies, and industry <br/>analysis delivered to you inbox</p>
                <a href="#" className='btn btn--light'> Subscribe Now &rarr;</a>
            </div>
        </section>
    </div>
  )
}

export default Home