export default function Header ({text,img}){
    

    return (
      <div className="header flex">
        {/* if provided and image render it */}
        {img && <img src = {img} />}
        <u>
          <h1>{text}</h1>
        </u>
      </div>
    );
}