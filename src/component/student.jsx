import React from 'react';

// Student component that accepts props
function Student({ name, age, course }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
            <h3>Name: {name}</h3>
            <p>Age: {age}</p>
            <p>Course: {course}</p>
        </div>
    );
}

function StudentList() {
    const [formData, setFormData] = React.useState({
        name: '',
        age: '',
        course: ''
    });
    const [students, setStudents] = React.useState([]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.age && formData.course) {
            setStudents([...students, formData]);
            setFormData({ name: '', age: '', course: '' }); // Reset form
        } else {
            alert('Please fill all fields');
        }
    };

    return (
        <div>
            <h2>Student Registration Form</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: '100px' }}>
                <div style={{ marginBottom: '10px' }}>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter student name"
                        style={{ padding: '5px', marginRight: '10px' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="Enter age"
                        style={{ padding: '5px', marginRight: '10px' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        placeholder="Enter course"
                        style={{ padding: '5px', marginRight: '10px' }}
                    />
                </div>
                <button type="submit" style={{ padding: '5px 20px', cursor: 'pointer' }}>
                    Add Student
                </button>
            </form>

            <h2>Student List</h2>
            {students.length === 0 ? (
                <p>No students added yet.</p>
            ) : (
                students.map((student, index) => (
                    <Student
                        key={index}
                        name={student.name}
                        age={student.age}
                        course={student.course}
                    />
                ))
            )}
        </div>
    );
}

export default StudentList;