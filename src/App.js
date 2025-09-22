import React from 'react';
import Header from './Header';
import Counter from './Counter';
import Student from './Student';

function App() {
    const students = [
        { name: 'Rahul', rollNumber: 101 },
        { name: 'Priya', rollNumber: 102 },
        { name: 'Ankit', rollNumber: 103 },
    ];

    return (
        <div>
            <Header />
            <Counter />
            <h2 style={{ textAlign: 'center' }}>Student List</h2>
            {students.map((student, index) => (
                <Student
                    key={index}
                    name={student.name}
                    rollNumber={student.rollNumber}
                />
            ))}
        </div>
    );
}

export default App;
