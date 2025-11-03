// import { useState } from 'react'

// function Student() {
//   const [students, setStudents] = useState([])
//   const [name, setName] = useState('')
//   const [age, setAge] = useState('')
//   const [course, setCourse] = useState('')

//   const handleAddStudent = (e) => {
//     e.preventDefault()
//     if (name && age && course) {
//       setStudents([...students, { name, age, course }])
//       setName('')
//       setAge('')
//       setCourse('')
//     }
//   }

//   return (
//     <div>
//       <h1>Student List</h1>
      
//       <form onSubmit={handleAddStudent}>
//         <div>
//           <input 
//             type="text" 
//             placeholder="Name" 
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>
//         <div>
//           <input 
//             type="number" 
//             placeholder="Age" 
//             value={age}
//             onChange={(e) => setAge(e.target.value)}
//           />
//         </div>
//         <div>
//           <input 
//             type="text" 
//             placeholder="Course" 
//             value={course}
//             onChange={(e) => setCourse(e.target.value)}
//           />
//         </div>
//         <button type="submit">Add Student</button>
//       </form>

//       <ul>
//         {students.map((student, index) => (
//           <li key={index}>
//             <h3>Name: {student.name}</h3>
//             <p>Age: {student.age}</p>
//             <p>Course: {student.course}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default Student;