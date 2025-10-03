import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App (){
     //prop -> funcionan como los parámetros de una función
     //También puedes pasar como props funciones o callbacks, igual que puedes pasar elementos
    const formatUsername = (userName) => `@${userName}`
    return(
        //React.Fragment
      <section className='app'>
        <TwitterFollowCard 
        formatUsername={formatUsername} 
        isFollowing 
        username= "marie" >
            María García
        </TwitterFollowCard>
        
        

        <TwitterFollowCard 
        formatUsername={formatUsername} 
        isFollowing={false}> 
            X Pérez
        </TwitterFollowCard>
        

        <TwitterFollowCard 
        formatUsername={formatUsername}   
        isFollowing 
        username= "letras" >
            Paco Ruiz
        </TwitterFollowCard>
        
      </section>
    )
}