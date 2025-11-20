import {Link} from "react-router";
import ScoreCircle from "./circlegraph";
import { usePuterStore } from "~/puter/puter";
import { useState,useEffect } from "react";

const Resume = ({ resume :{id,companyName,jobTitle,feedback,imagePath}} :{resume: Resume}) => {
  const {fs,kv} = usePuterStore();
  const [resumeurl,setresumeurl]= useState('');
useEffect(()=>{
      const loadresume:() => Promise<void> = async()=>{
        
         const blob=await fs.read(imagePath);
         if(!blob) return;
         const url= URL.createObjectURL(blob);
         setresumeurl(url);
      }
      loadresume();
},[imagePath])
    return (
        <>
           <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-1000">
              <div className="resume-card-header ">
               <div className="flex flex-col break-word font-bold text-black  gap-2">
            { companyName &&   <h2 className=" text-lg text-gray-500 wrap-break-word ">{companyName}</h2> }
            { jobTitle &&   <h3 className="text-md text-gray-400 wrap-break-word">{jobTitle}</h3>}
            {
               !jobTitle && !companyName && (
                  <h2 className="font-semibold text-sm text-gradient text-gray-800">
                     YOUR RESUME 
                  </h2>
               )
            }
               </div>
               <div className="  ">
                <ScoreCircle score={feedback.overallScore} />
               </div>
               </div>
              { resumeurl && (<div className=" animate-in fade-in duration-1000  gradient-border">
                  <div className="w-full h-full">
                     <img src={resumeurl} alt="Resume Preview" className="hover:scale-105 transition-transform duration-300 w-full object-cover object-top h-[350px] max-sm:h-[250px]" />
                  </div>
           </div> )}
           </Link>
           
        </>
    )
}
export default Resume;