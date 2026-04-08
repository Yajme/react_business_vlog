export interface Blog { 
    id: number;
    title : string;
    author : string;
    authorRole : string;
    date : string;
    category : string;
    readTime : string;
    image : string;
    excerpt : string;
    content : string;
    featured : boolean;
    
}


export interface Business {
    id : number;
    name : string;
    category : string;
    description:  string;
    date : string;
    revenue : string;
    employees : number;
    location : string;
    image : string;
    featured : boolean;
}

export interface Filter {
    query? : string;
    category? : string;
}