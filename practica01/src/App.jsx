import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App (){
     //prop -> funcionan como los parámetros de una función
     //También puedes pasar como props funciones o callbacks, igual que puedes pasar elementos
    //Función prop ->const formatUsername = (userName) => `@${userName}`
    //Prop como elemento
    const formattedUserName = (<span>@{nombre}</span>)
    return(
        //React.Fragment
      <section className='app'>
        <TwitterFollowCard 
        formattedUserName={formattedUserName} 
        isFollowing 
        username= "marie" 
        name= "María García"/>

        <TwitterFollowCard 
        formattedUserName={formattedUserName} 
        isFollowing={false} 
        username= "anime" 
        name= "X Pérez"/>

        <TwitterFollowCard 
        formattedUserName={formattedUserName} 
        isFollowing 
        username= "letras" 
        name= "Paco Ruiz"/>
      </section>
    )
}