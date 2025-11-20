import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router"
import { usePuterStore } from "~/puter/puter"

export const meta=()=>{
    [
        {
            title:"AUTH PAGE"
        },
        {
            description:"This is the auth page",
            greeting:"Welcome to the Auth Page"
        }
    ]

}



const Auth=()=>{
    const {isLoading,auth}=usePuterStore()
     const location =useLocation();
     const next=location.search.split("next=")[1] ;
     const navigate =useNavigate();
    useEffect(()=>{
       if(auth.isAuthenticated){
        navigate(next || "/");
       }
    },[auth.isAuthenticated,next])
    return(
 
        <>
        <main className=" bg-[url('public/public/images/bg-main.svg')] min-h-screen bg-cover flex items-center justify-center ">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10" >
                   <div className="flex flex-col items-center gap-2 text-center">
                        <h1>Welcome</h1>
                        <h2>Log In to Continue Your Job Journey</h2>
                    </div>
                    <div>
                        { isLoading ? (
                            <button className="auth-button animate-pulse">
                                Get started ...
                            </button>
                        ):(
                            auth.isAuthenticated?(
                                <button className="auth-button" onClick={auth.signOut}>
                                    Log out
                                </button>
                            ):(
                                <button className="auth-button" onClick={auth.signIn}>
                                    login
                                </button>
                            )
                        )

                        }
                    </div>
                </section>
            </div>
        </main>
        </>
    )
}
export default Auth;    