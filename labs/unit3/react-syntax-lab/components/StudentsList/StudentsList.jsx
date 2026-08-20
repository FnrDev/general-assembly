function StudentList() {
    const students = ['Ahmad','Ali','Malak','Fatema','Ammar','Zainab','Raghad','Zaid']

    return (
        <ul>
            {students.filter(student => student !== 'Zaid').map(student => (
                <li key={student}>{student}</li>
            ))}
        </ul>
    )
}

export default StudentList