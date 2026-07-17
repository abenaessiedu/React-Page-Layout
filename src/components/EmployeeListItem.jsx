
import { employees } from "../data"
import EmployeeList from "./EmployeeList"

export default function EmployeeListItem({employees}) {
    return (
        <> 
            Name: {name}
            <p> Profession: {profession} </p>
        </>







    //    <section className="profile">
    //         <h2> {name} </h2>
    //         <img 
    //         className="photo"
    //         src={imageUrl}
    //         alt={name}
    //         width={50}
    //         height={50}
    //         />
    //         <ul> 
    //             <li> 
    //                 <b> Profession: </b>
    //                 {profession}
    //             </li>
               
    //         </ul>

         
        
       
        
    //     </section>
    )
}