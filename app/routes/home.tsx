import type { Route } from "./+types/home";
import Navbar from "~/component/navbar";

import Resume from "~/component/resmuecard";
import { usePuterStore } from "~/puter/puter";
import {  useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "RESUME-ADVICER" },
    { name: "description", content: "AI-Powered Resume Analysis" },
  ];
}

export default function Home() {
  const {auth,kv} = usePuterStore();
    const navigate=useNavigate();
    const[resume,setresume]=useState<Resume[]>([]);
    const [load ,setload]=useState(false);

  useEffect(()=>{
    if(!auth.isAuthenticated){
        navigate("/auth?next=/");
    }
  },[auth.isAuthenticated,navigate])
 useEffect(()=>{
    const handleresume=async()=>{
      setload(true);
     const resumes=(await kv.list('resume:*',true)) as KVItem[];
     const parsedresume:any=resumes.map((resume)=>(
      JSON.parse(resume.value )as Resume
     ))
     console.log("suceesfullyparsed",parsedresume);
      setresume( parsedresume);
      setload(false);
    
   
  }
  handleresume()
},[])

  return <main className="bg-[url('/public/images/bg-main.svg')]  bg-cover  scroll-smooth">
             <Navbar />
             <section className=" main-section ">
          <div className=" page-heading py-16">
            <h1 className="font-bold">Track Your Application and Resume Rating</h1>
            {
              !load && resume?.length ===0 ?(
                
                 <h2 className="">No Resume Found,Upload your Resumes ...!</h2>
              ):(
               <h2 className="">Review Your Submission And Check Ai Powered Feedback</h2>
              )
            }
          </div>
          <div>
            { load &&
(
  <div className=" flex flex-col justify-center items-center">
            <img src="/public/images/resume-scan.gif" alt="review gif" className="w-[200px]" />
  </div>
)
            }
          </div>
         
          { !load && resume.length >0 &&(
  <div className="resumes-section ">{
  resume.map((resume)=>(
   <Resume key={resume.id} resume={resume} />
  ))}

  </div>
)
}
{ !load && resume?.length ===0 &&(
    <div className="flex flex-col items-center justify-center mt-10 gap-4">
            <Link to="/upload" className="primary-button w-fit text-xl font-semibold">
              Upload Resume
            </Link>
          </div>
)

}

 </section>
</main>
}
