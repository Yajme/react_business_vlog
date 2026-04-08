import { Clock,MapPin,DollarSign,Users,Star, User } from "lucide-react";
import {truncateText} from '../utils/textHelper.ts';

interface FeaturedProps {
    img : string;
    category : string;
    readTime : string;
    title: string;
    excerpt: string;
    author : string;
    authorRole : string;
  
}
interface BlogProps {
    img : string;
    category : string;
    readTime : string;
    title: string;
    excerpt: string;
    author : string;
    date : string;
}
export const BlogCard = ({img,category,readTime,title,excerpt,author,date}:BlogProps) =>{
return (
<div className="rounded-2xl w-full h-full bg-light shadow-md overflow-hidden group cursor-pointer">
            {/* Wrapper */}
            <div className="flex flex-col h-full">
                {/* Left */}
                <div>
                <img src={img} alt={title} 
                className="w-full object-cover aspect-video"
                />
                </div>
                {/* Right */}
                <div className="flex flex-col h-full justify-center px-6 py-8">
                    {/* Category and TimeRead */}
                    <div className="flex gap-3 items-center">
                        <span className="rounded-2xl bg-gray-200 text-gray-600 py-1 px-2 font-semibold">{category}</span>
                        <span className="rounded-2xl text-gray-500 flex py-1 px-2 gap-2"><Clock/> {readTime}</span>
                    </div>
                    <div className="max-h-md">
                        <h6 className="my-4 group-hover:text-primary duration-300">{truncateText(title,40)}</h6>
                        <p className="text-text">{truncateText(excerpt,64)}</p>
                    </div>
                    {/* Footer */}
                    <div className="flex justify-between items-center mt-6">
                        {/* Author */}
                        <div className="flex gap-3 items-center">
                                <p className="flex text-muted"><User className="mr-2"/>{author}</p>
                                <p>&bull;</p>
                                <p className="text-muted">{date}</p>
                            
                        </div>
                       
                    </div>
                </div>
            </div>
</div>
);
}
export const FeaturedBlogsCard = ({img,category,readTime, title,excerpt, author, authorRole} : FeaturedProps) =>{
    return(
        <div className="rounded-2xl w-full h-2xl bg-light shadow-md overflow-hidden group cursor-pointer">
            {/* Wrapper */}
            <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left */}
                <div>
                <img src={img} alt={title} 
                className="w-full "
                />
                </div>
                {/* Right */}
                <div className="grid grid-cols-1 justify-center px-6 py-8">
                    {/* Category and TimeRead */}
                    <div className="flex gap-3 items-center">
                        <span className="rounded-2xl bg-secondary text-primary py-1 px-2 font-semibold">{category}</span>
                        <span className="rounded-2xl text-gray-500 flex py-1 px-2 gap-2"><Clock/> {readTime}</span>
                    </div>
                    <div className="">
                    <h3 className="my-4 group-hover:text-primary duration-300">{title}</h3>
                    <p className="text-text">{excerpt}</p>
                    </div>
                    {/* Footer */}
                    <div className="flex justify-between items-center mt-6">
                        {/* Author */}
                        <div className="flex gap-3 items-center">
                            <span className="rounded-full bg-primary text-2xl font-bold size-12 text-white flex items-center justify-center">{author.charAt(0)}</span>
                            <div className="flex flex-col ">
                                <h6 className="">{author}</h6>
                                <p className="text-muted">{authorRole}</p>
                            </div>
                        </div>
                        <a href="#" className="text-primary font-bold"> Read More &rarr;</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
interface BusinessProps {
    name : string;
    category : string;
    description:  string;
    revenue : string;
    employees : number;
    location : string;
    image : string;
    isFeatured : boolean
}
export const BusinessCard = ({name,category,description,revenue,employees,location,image,isFeatured} : BusinessProps) =>{

    return (
        <div className="rounded-2xl w-full h-2xl bg-light shadow-md overflow-hidden grid grid-cols-1 hover:scale-110 duration-300 transition-all">
            {/* Left */}
            <div>
                <img 
                src={image} alt={name}
                className="w-full aspect-video "
                />

            </div>
            {/* Right */}
            <div className="grid grid-cols-1 px-8 pb-6 pt-6">
            {/* Category & Badge */}
            <div className="flex justify-between items-center">
                <span className="rounded-2xl bg-secondary text-primary py-1 px-2 font-semibold">{category}</span>
               {isFeatured ? ( <span className="flex gap-1  text-gold"><Star className="fill-gold"/>Featured</span>) : ''}
            </div>
            {/* Content */}
            <div className="my-4">
                <h5>{name}</h5>
                <p className="text-text">{description}</p>
            </div>
            {/*Stats  */}
            <div className="grid grid-cols-2 gap-y-2">
                <span className="flex  text-muted gap-1"><DollarSign className="text-money"/>{revenue}</span>
                <span  className="flex gap-1 text-muted"><Users className="text-primary"/>{employees}</span>
                <span className="flex text-muted gap-1"><MapPin className="text-rose"/> {location}</span>
            </div>
            </div>
        </div>
    )
}