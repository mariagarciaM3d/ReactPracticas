export function TwitterFollowCard ({children, username='unknow', isFollowing}) {
   

    return (
          <article className="tw-followCard">
            <header className="tw-followCard-header">
                <div className="tw-followCard-circle"></div>
                <div className="tw-followCard-info">
                    {children}
                    <span className="tw-followCard-infoUsername">@{username}</span>
                </div>
            </header>
            <aside>
                <button className="tw-followCard-button">Seguir</button>
            </aside>
        </article>
    )
}
//La base de la reutilización son las propiedades entre llaves para que se evalue
//valor por defecto  username='unknow