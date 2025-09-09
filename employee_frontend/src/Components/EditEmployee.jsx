import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeService from '../Service/EmployeeService'

const EditEmployee = () => {
    const navigate= useNavigate()

    const {id } =useParams();

    const [employee, setEmployee]= useState({
        id:id,
        firstName:"",
        lastName:"",
        emailId:"",
    });

    useEffect(()=>{
            const fetchData= async () =>{
              
              try{
                const response= await EmployeeService.getEmployeeById(employee.id);
                setEmployee(response.data);
              }catch(error){
                console.log(error);
                
              }
              
            };
            fetchData();
        }, [])

    
     const {firstName, lastName ,emailId}= employee;

    const onInputChange =(e) =>{
        setEmployee({...employee, [e.target.name] : e.target.value})
    }

   

    const updateEmployee=(e)=>{
        e.preventDefault();
        EmployeeService.updateEmployee(employee, id)
        .then((response) =>{
            console.log(response)
            navigate("/")
        })
        .catch((error)=>{
            console.log(error)
        })
    }

    return (
        <div className='container grid h-screen place-items-center'>
            <div className='max-w-xl mx-40 bg-slate-800 rounded shadow py-4 px-8 '>
            <div className='text-4xl tracking-wider font-bold text-center py-4 px-8'>
                <p>Edit Employee <i className="fa-solid fa-user"></i> </p>
            </div>
            
            <div className='mx-10 my-2'>
            <input
            name='firstName' 
            value={employee.firstName}
            onChange={(e)=>onInputChange(e)} 
            
             className='w-full py-2 px-2 rounded my-4 text-slate-800 bg-white' type="text" placeholder='Enter Your FirstName' />
            <input 
            value={employee.lastName}
            name='lastName' onChange={(e)=>{onInputChange(e)}} 
            className='w-full py-2 px-2 rounded my-4 text-slate-800 bg-white' type="text" placeholder='Enter Your LastName ' />
            <input 
            value={employee.emailId}
            name='emailId' onChange={(e)=>{onInputChange(e)}} 
            className='w-full py-2 px-2 rounded my-4 text-slate-800 bg-white' type="email" placeholder='Enter Your EmailId' />
            </div>
            <div className='flex my-4 space-x-4 px-20'>
            <button 
            onClick={updateEmployee} 
            className='bg-green-400 hover:bg-green-800 py-2 px-6 rounded'>Save</button>
              <button 
             onClick={()=>navigate("/")}
            className='bg-red-400 hover:bg-red-800 py-2 px-6 rounded'>Cancel</button>
            </div>
            
        </div>
        </div>
        
    )
}

export default EditEmployee