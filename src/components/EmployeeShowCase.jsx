

export default function EmployeeShowCaseContainer({img,name,desc,information}) {

    const i = information.map((i)=>{

        return(<EmployeeShowCaseItem key = {i.text} text = {i.text} subText={i.subText}></EmployeeShowCaseItem>)

    })
  return (
    <div className="employeeShowCaseContainer flex flex_direction_column">
      <EmployeeShowCaseHeader
        img={img}
        name={name}
        desc={desc}
      ></EmployeeShowCaseHeader>
      {i}
    </div>
  );
}

function EmployeeShowCaseHeader({ img, name, desc }) {

    return (
      <div className="employeeShowCaseHeader flex">
        <div className="empolyeeShowCaseImgContainer flex">
          <img src={img}></img>
        </div>

        <div className="empolyeeShowCaseTextContainer flex flex_direction_column ">
          <h2 className="nameText">{name}</h2>
          <p className="descText">{desc}</p>
        </div>
      </div>
    );
}



function EmployeeShowCaseItem({ text, subText }) {

    return (
      <div className="employeeShowCaseItem flex flex_direction_column">
        <img></img>
        <h2>{text}</h2>
        <p>{subText}</p>
        <img src = "../public/back.png"/>
      </div>
    );
}