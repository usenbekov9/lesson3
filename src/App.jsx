// props - свойства компонента
// hof - higher order function (for) .map .filter .reduce
//callback - функция обратного вызова
<link rel="stylesheet" href="./index.css" />
function App() {
  const cardItems = [
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "aqua" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "yellow" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },
    { title: "Транспорт", imgSrc: "https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fcategory-icon%2F90%2F84%2F3a%2Fcdd597490fd58d35c14903362c.png&w=256&q=75", bgColor: "red" },

  ];

  const cards = cardItems.map( value => {
      return <Card bgColor={value.bgColor} title={value.title} imgSrc={value.imgSrc} />
    });
    
  return (
    <>
    {cards}
    </>
  )
}

export default App

const Card = (props) => {
  // props = {}
  return <div className="card-container" style={{
    backgroundColor: props.bgColor
  }}>
    <h5>{props.title}</h5>
    <img src={props.imgSrc} alt="" />
  </div> 
}

export { Card }

