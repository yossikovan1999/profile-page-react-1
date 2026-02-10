import "./Card.css"
import Button from "../button/Button";

function Card({imgUrl, name, description, personType}){
    return (
        <div className="card">
            <section class="card-img">
                <img src={imgUrl}/>
            </section>
            <section class="card-text">
                <h2>{name}</h2>
                <p>{description}</p>
            </section>
            <section class="card-btn">
                <Button personType={personType}></Button>
            </section>
        </div>
    )
}


export default Card;