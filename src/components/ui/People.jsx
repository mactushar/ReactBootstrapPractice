

const People = ({children,user,className=""}) => {
  return (<>
  <div className={`${className}`}>
    
    <img src={user} alt="" className={`${className}`}/>
  </div>
  </>)
};
export default People;
