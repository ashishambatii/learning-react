export default function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img
                    className="main-image"
                    src={props.img.src}
                    alt={props.img.alt}
                />
            </div>

            <div className="entry-content">
                <img
                    className="marker"
                    src="/marker.png"
                    alt="Location marker"
                />

                <span>{props.country}</span>

                <a href={props.googleMapsLink} target="_blank">
                    View on Google Maps
                </a>

                <h2>{props.title}</h2>

                <p>{props.dates}</p>

                <p>{props.text}</p>
            </div>
        </article>
    )
}