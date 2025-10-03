export function TwitterFollowCard ({ formattedUserName, username, name, isFollowing}) {
   

    return (
          <article className="tw-followCard">
            <header className="tw-followCard-header">
                <div className="tw-followCard-circle"></div>
                <div className="tw-followCard-info">
                    <strong>{name}</strong>
                    <span className="tw-followCard-infoUsername">{formattedUserName}</span> 
                </div>
            </header>
            <aside>
                <button className="tw-followCard-button">Seguir</button>
            </aside>
        </article>
    )
}
//La base de la reutilización son las propiedades entre llaves para que se evalue