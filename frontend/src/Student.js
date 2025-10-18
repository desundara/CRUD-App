import React, { useEffect, useState } from 'react'
import axios from'axios'
import { Link } from 'react-router-dom'

function Student() {
    const [student, setStudent] = useState([])
    
    useEffect(()=> {
        axios.get('http://localhost:8081/student')
        .then(res => setStudent(res.data))
        .catch(err => console.log(err));
    }, [])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8081/delete/${id}`)
            setStudent(student.filter(s => s.id !== id))
        } catch(err) {
            console.log(err);
        }
    }

    return (
    <div className='d-flex min-vh-100 bg-primary justify-content-center align-items-center p-3'>
        <div className='w-100 bg-white rounded p-3' style={{maxWidth: '900px'}}>
            <div className='d-flex justify-content-between align-items-center mb-3 flex-wrap'>
                <h2 className='mb-2 mb-md-0'>Students</h2>
                <Link to="/create" className='btn btn-success'>Add +</Link>
            </div>
            
            {/* Desktop Table */}
            <div className='table-responsive d-none d-md-block'>
                <table className='table table-striped'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {student.map((data, i)=> (
                            <tr key={data.id || i}>
                                <td>{data.name}</td>
                                <td>{data.email}</td>
                                <td>
                                    <Link to={`/update/${data.id}`} className='btn btn-primary btn-sm me-2'>Update</Link>
                                    <button className='btn btn-danger btn-sm' onClick={ e => handleDelete(data.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className='d-md-none'>
                {student.map((data, i)=> (
                    <div key={data.id || i} className='card mb-3'>
                        <div className='card-body'>
                            <h5 className='card-title'>{data.name}</h5>
                            <p className='card-text text-muted'>{data.email}</p>
                            <div className='d-flex gap-2'>
                                <Link to={`/update/${data.id}`} className='btn btn-primary btn-sm flex-fill'>Update</Link>
                                <button className='btn btn-danger btn-sm flex-fill' onClick={ e => handleDelete(data.id)}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {student.length === 0 && (
                <div className='text-center text-muted py-5'>
                    No students found. Add your first student!
                </div>
            )}
        </div>
    </div>
    )
}

export default Student