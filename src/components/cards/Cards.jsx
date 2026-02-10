import "./Cards.css";
import Card from "../card/Card";
import "../../App.css";

function Cards({ name, description }) {
  const arr = [
    {
      imgUrl:
        "https://static.boredpanda.com/blog/wp-content/uploads/2016/05/The-World-In-Faces-project-Diversity-of-the-world-through-the-portraits-of-its-people-572799a1e5732__880.jpg",
      name: "guy",
      description: "BBC news interview",
      personType: "teacher",
    },
    {
      imgUrl:
        "https://t4.ftcdn.net/jpg/02/83/20/87/240_F_283208703_Pg5Yj1yAlTcgML0r9eHtXzd5UKk8c1sr.jpg",
      name: "Bob",
      description: "Good farmer from texas",
      personType: "teacher",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
    {
      imgUrl:
        "https://as1.ftcdn.net/v2/jpg/18/55/36/50/1000_F_1855365088_N7noQfMt9DvNgOCQu8SpZMeuFNOGqEES.jpg",
      name: "Hondu",
      description: "I love fried chiken",
      personType: "friend",
    },
  ];

  return (
    <div className="cards">
      {arr.map((obj) => (
        <Card
          imgUrl={obj.imgUrl}
          name={obj.name}
          description={obj.description}
          personType={obj.personType}
        />
      ))}
    </div>
  );
}

export default Cards;
