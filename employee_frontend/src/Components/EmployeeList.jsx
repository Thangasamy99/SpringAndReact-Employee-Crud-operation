import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeService from '../Service/EmployeeService';

const EmployeeList = () => {

    const [loading, setLoading]= useState(true);

    const [employee, setEmployee]= useState(null);

    useEffect(()=>{
        const fetchData= async () =>{
          setLoading(true)
          try{
            const response= await EmployeeService.getEmployee();
            setEmployee(response.data);
          }catch(error){
            console.log(error);
            
          }
          setLoading(false)
        };
        fetchData();
    }, [])


    const deletEmployee= (e, id) =>{
      console.log( id)
      e.preventDefault();
      EmployeeService.deleteEmployee(id)
      .then(()=>{
        if(employee){
        setEmployee((prevElement)=>{
          return prevElement.filter((employee) => employee.id !==id )
        })
      }
      })
    } 

    const editEmployee= (e, id) =>{
      e.preventDefault();
      navigate(`/editemployee/${id}`)
    }

    const navigate=useNavigate();

  return (
    <div>
        <div className='container w- mx-auto my-8 grid  place-items-center'>
        <div>
          <button 
          onClick={()=> navigate("/addemployee")}
          className='bg-slate-600 hover:bg-blue-700  my-12 font-semibold px-20 py-2 rounded '>Add Employee  <i className="fa-solid fa-user"></i></button>
        </div>

        <div className='grid  place-items-center'>
          <table className='shadow  border-2 border-blue-300'>
            <thead className='bg-slate-600'>
              <tr>
              
              <th className='px-6 py-3 uppercase tracking-wide'>First Name</th>
              <th className='px-6 py-3 uppercase tracking-wide'>Last Name</th>
              <th className='px-6 py-3 uppercase tracking-wide'>EmailId</th>
              <th className='px-6 py-3 uppercase tracking-wide'>Action</th>
              </tr>
            </thead>
            {!loading && (
            <tbody>
              {employee.map((employee)=>(
              <tr className='hover:bg-white hover:text-black'>
                <td className=' text-left px-6 py-4 whitespace-nowrap'>{employee.firstName}</td>
                <td className=' text-center px-6 py-4 whitespace-nowrap'>{employee.lastName}</td>
                <td className=' text-left px-6 py-4 whitespace-nowrap'>{employee.emailId}</td>
                <td className=' text-left px-6 py-4 whitespace-nowrap'>
                  <a 
                    onClick={(e, id)=> editEmployee(e, employee.id) }

                  className='hover:text-green-600 px-4 py-2 rounded  border-2 border-green-400 hover:border-0 cursor-pointer mr-2'
                  >Edit <i className="fa-solid fa-user-pen pl-1"></i></a>
                  <a 
                  className='hover:text-red-600 px-4 py-2 rounded  border-2 border-red-400 hover:border-0 cursor-pointer '
                  onClick={(e, id)=> deletEmployee(e, employee.id)}
                  >Delete<i className="fa-solid fa-trash pl-1"></i></a>
                </td>


              </tr>
              ))}
             
              
            </tbody>
             )}
          </table>
        </div>
      </div>
    </div>
  )
}

export default EmployeeList