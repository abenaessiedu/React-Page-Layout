import { employees } from "../data"
import EmployeeListItem from "./EmployeeListItem"

export default function EmployeeList({name, profession}) {
        return (
        <>
            {employees.map((e) => (
                <Employee
                    key={e.name}
                    name={e.name}
                    profession={e.profession}
                />
            ))}
        </>
    );
}