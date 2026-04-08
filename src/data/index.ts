import blogs from './blogs.json';
import businesses from './businesses.json';
import type {Blog,Business,Filter}from '../types/';


export const getFeaturedBlogs = ():Blog[] =>{
    return (blogs as Blog[]).filter((blog)=>blog.featured);
}

export const getFeaturedBusiness = ():Business[] =>{
    return (businesses as Business[]).filter((business)=>business.featured);
}

export const getBusinessNotFeatured = ():Business[]=>{
     return (businesses as Business[]).filter((business)=>!business.featured);
}
// Get Filtered / All

export const getBlogs = ({ query = "", category = "" }: Filter): Blog[] => {
  return (blogs as Blog[]).filter((blog) => {
    const matchesQuery =
      query === "" ||
      blog.title.toLowerCase().includes(query.toLowerCase()) ||
      blog.author.toLowerCase().includes(query.toLowerCase())

    const matchesCategory =
      category === "" ||
      blog.category.toLowerCase() === category.toLowerCase()

    return matchesQuery && matchesCategory
  })
}