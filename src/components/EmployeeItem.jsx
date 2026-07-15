export default function EmployeeItem({img,name,desc}){


return (
  <div className="employeeItem flex">
    
    <div className="imgContainer flex">
      <img src={img}></img>
    </div>

    <div className = "textContainer ">
        <h2 className ="nameText">{name}</h2>
        <p className = "descText">{desc}</p>

    </div>
  </div>
);

}