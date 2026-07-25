import { useEffect, useState } from "react";
import { SharedStackNavigator } from "./navigation/stack";
import SplashScreen from "./screens/SplashScreen";
import { AuthStackNavigator } from "./navigation/stack";


export default function AppGate(){
    const [loading, setLoading] = useState(true)

    const user = null
    useEffect(()=>{
        setTimeout(()=>{
            setLoading(false)
        }, 2000)
    }, [])

 if(loading) return <SplashScreen/>

 return user ? <SharedStackNavigator/>:<AuthStackNavigator/>
}