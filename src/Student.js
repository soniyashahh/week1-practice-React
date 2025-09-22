import React from 'react';

function Student({ name, rollNumber }) {
    return (
        <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
            <h3>Name: {name}</h3>
            <p>Roll Number: {rollNumber}</p>
        </div>
    );
}

export default Student;
