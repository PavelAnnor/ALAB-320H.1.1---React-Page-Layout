
import SearchBar from "./components/SearchBar";
import Header from "./components/Header";
import EmployeeItem from "./components/EmployeeItem";
import EmployeeShowCaseContainer from "./components/EmployeeShowCase";


const employees = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTowRyl816FjtKUwUMcBApBu8O2fqA8PhyJFlr03iVmxwitudB8BYYhpqo&s=10",
    name: "Derrick Fisher",
    desc: "President and CEO",
  },
  {
    img: "https://jcpportraits.com/wp-content/uploads/2026/03/262-004-JCP-Headshots-Gallery-Image-4.jpg",
    name: "Samantha Wilkes",
    desc: "CFO",
  },
  {
    img: "https://lisamaco.com/wp-content/uploads/2024/12/Professional-Headshot.jpg",
    name: "Jayson Bell",
    desc: "VP of Legal",
  },
  {
    img: "https://image9.photobiz.com/8584/25_20250211173418_11291576_large.jpg",
    name: "Jacky Kline",
    desc: "VP of Marketing",
  },
  {
    img: "https://www.bethesdaheadshots.com/wp-content/uploads/2024/04/Jonathan-Kuteyi-wells-fargo-800x800-1.jpg",
    name: "Harlold Turner",
    desc: "Head of Development",
  },
  {
    img: "https://i.pinimg.com/736x/7e/83/0e/7e830e9c49dee63d546ba2b376523d30.jpg",
    name: "Mark Clatenbrerg",
    desc: "VP of Sales",
  },
];

const info = [
  { text: "Call Office", subText: "862-345-1092" },
  { text: "Call Mobile", subText: "362-341-4092" },
  { text: "SMS", subText: "862-345-0012" },
  { text: "Email", subText: "DerrickFisher@outlook.com" },
];



  
export default function App(){

  return (
    <AppContainer>
      <Page id="HomePage">
        <Header text="Employee Directory"></Header>
        <SearchBar></SearchBar>
        <hr />

        <EmployeeList employees={employees}></EmployeeList>
      </Page>

      <Page id="Employee Page">
        <Header text="Employee" img="./public/back.png"></Header>
        <EmployeeShowCaseContainer
          img={employees[0].img}
          name={employees[0].name}
          desc={employees[0].desc}
          information={info}
        ></EmployeeShowCaseContainer>
      </Page>
    </AppContainer>
  );
}



function Page(props){

  return (
    <div className="page flex flex_direction_column" id={props.id}>
      {props.children}
    </div>
  );
}

function AppContainer(props){
  return(

    <div className = "flex">
      {props.children}
    </div>
  )
}


function EmployeeList(p){

  const employeeElements = p.employees.map((e) => {
    return (
      <EmployeeItem key = {e.name}img={e.img} name={e.name} desc={e.desc}></EmployeeItem>
    );
  });

  return <div className="flex flex_direction_column employeeList">

    {employeeElements}


  </div>;
}


