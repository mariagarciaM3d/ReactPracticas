import { useState } from "react"
export function TwitterFollowCard({ children, username = 'unknow'}) {
    /*Estado, devuelve un array de dos posiciones 0, 1
    const state = useState(false)
    const isFollowing = state[0] Valor del estado (luz encendida o no)
    const setIsFollowing= state [1] Cambia el valor (Interruptor)*/
    //Desestructuracion. Poner lo mismo que lo anterior pero en una sola línea
    const [isFollowing, setIsFollowing]= useState(false)
    


    const text = isFollowing ? 'Siguiendo' : 'Seguir' //Renderizado condicional 
    const buttonClassName= isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button' //Condicional de clases css
    //Función para cambiar el estado si haces clic
    const handleClick= () =>{
        setIsFollowing (!isFollowing)
    }

    return (
        <article className="tw-followCard" >
            <header className="tw-followCard-header">
                <div className="tw-followCard-circle"></div>
                <div className="tw-followCard-info">
                    {/*Informacion*/}
                    {children}
                    <span className="tw-followCard-infoUsername">@{username}</span>
                </div>
            </header>
            <aside style={{display: "flex", alignItems: "end"}}>
                <button className={buttonClassName} onClick={handleClick}>{/*condicional clases*/}
                    {text}
                </button>
            </aside>
        </article>
    )
}
//La base de la reutilización son las propiedades entre llaves para que se evalue
//valor por defecto  username='unknow
