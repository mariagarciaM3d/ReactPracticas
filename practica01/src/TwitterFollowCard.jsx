export function TwitterFollowCard({ children, username = 'unknow', isFollowing }) {
    const text = isFollowing ? 'Siguiendo' : 'Seguir' //Renderizado condicional 
    const buttonClassName= isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button' //Condicional de clases css

    return (
        <article className="tw-followCard">
            <header className="tw-followCard-header">
                <div className="tw-followCard-circle"></div>
                <div className="tw-followCard-info">
                    {/*Informacion*/}
                    {children}
                    <span className="tw-followCard-infoUsername">@{username}</span>
                </div>
            </header>
            <aside>
                <button className={buttonClassName}>{/*condicional clases*/}
                    {text}
                </button>
            </aside>
        </article>
    )
}
//La base de la reutilización son las propiedades entre llaves para que se evalue
//valor por defecto  username='unknow
