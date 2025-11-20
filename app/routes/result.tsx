import { use, useEffect, useState } from "react";
import {useParams} from "react-router";
import {Link} from "react-router";
import { usePuterStore } from "~/puter/puter";
import { useNavigate } from "react-router";
import Summary from "~/component/summary";
//import ATS from "~/component/ats";
import Details from "~/component/details";
import ATS from "~/component/ats";
import resumes from "~/constant/context";

//import backlogo from "~public/public/icons/back.svg";
const metadata={
    title:"RESUME-ADVICER | FEEDBACK OF RESUME",
    description:"AI-Powered Resume Analysis and Feedback"
}
export default function Result() {
    const{kv,fs,auth,isLoading}=usePuterStore();
    const navigate=useNavigate();
    const {id}= useParams();
    const[image,setimage]=useState('');
    const [pdf,setpdf]=useState('');
    const [feedback,setfeedback]=useState<Feedback|null>(null);

    useEffect(()=>{
     const loadhandle= async()=>{
        const resumedata=await kv.get(`resume:${id}`);
        if(!resumedata) return ;
        const data=JSON.parse(resumedata as string);
        const resumeblob= await fs.read(data.resumePath);
        if(!resumeblob) return;
        const pdfblob= new Blob([resumeblob],{type:'application/pdf'});
        const pdfurl= URL.createObjectURL(pdfblob);
        setpdf(pdfurl);
         const imageblob= await fs.read(data.imagePath);
            if(!imageblob) return;
            const imageurl= URL.createObjectURL(imageblob);
            setimage(imageurl);
            setfeedback(data.feedback);
     }
        loadhandle();
    },[id])
    useEffect(()=>{
        if(!auth.isAuthenticated && !isLoading){
            navigate(`/auth?next=/result/${id}`);
        }
    },[navigate,isLoading])
    console.log(feedback);
    return(
        <>
        <main className="pt-0!">
           <nav className=" resume-nav">
            <Link to="/" className=" ">
            <div className="flex  items-center justify-center gap-3.5 hover:scale-105 duration-300  duration-300">
            <img src="/public/icons/back.svg" alt="back" className="w-4 h-4" />
            <span className="text-gradient text-xl font-semibold    ">Back Button</span>
            </div>
            </Link>
            <Link to="/upload">
              <button className="primary-button hover:scale-105 duration-300  ">
                         <b>Upload New Resume</b>
              </button>
            </Link>
           </nav>
                 
            <div className="flex flex-row w-full max-lg:flex-col-reverse">
                <section className="feedback-section bg-[url('/public/images/bg-small.svg') bg-cover h-[100vh] sticky top-0 items-center justify-center">
                    {image && pdf && (
                        <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-wxl:h-fit w-fit">
                            <a href={pdf} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={image}
                                    className="w-full h-full object-contain rounded-2xl"
                                    title="resume"
                                />
                            </a>
                        </div>)
}
                        </section>
                         <section className="feedback-section">
                    <h2 className="text-4xl text-black font-bold">Resume Review</h2>
                    {feedback ? (
                        <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                             
                             <Summary  feedback={feedback || 0} />
                             < ATS score={feedback.ATS.score ||0} suggestions={feedback.ATS.tips ||[]} />
                             <Details  feedback={feedback} />
                        </div>
                    ) : (
                        <div className="flex items-center">
                        <img src="/public/images/resume-scan-2.gif" alt="finderlogo" className="w-full" />
                        </div>
                    )}
                </section>
                    
              
            </div>
        </main>
    

        </>
    
    )
}