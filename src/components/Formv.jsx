import React, { useState,useRef ,useEffect } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'



function Formv() {
    const [data,setdata]=useState({
        Username:"",
        Empid:"",
        Role:"",
        
})
const valid =yup.object().shape({
    Username:yup.string().required("field is required"),
    Empid: yup.number().integer().required("please enter Employee ID"),
    Role:yup.string().required("please enter role")
})

   const usernameRef = useRef(null);
  const Empidref = useRef(null);
  const Roleref = useRef(null);

   useEffect(() => {
    usernameRef.current.focus();
  }, []);

const formik = useFormik({
    initialValues:data,
    validationSchema:valid,
    onSubmit:(value)=>{console.log(value);
        setdata(value)}
})
// console.log(formik);


return (
    <div>
        <h1>Employee Form</h1>
        <form onSubmit={formik.handleSubmit} noValidate>
            <label htmlFor="Username">Employee name </label><input  ref={usernameRef} type='text' name='Username' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
            {formik.errors.Username && formik.touched.Username &&
            <div>{formik.errors.Username}</div>}
            <br />
            <br />
            <label htmlFor="Empid">Employee ID </label><input ref={Empidref} type="number" name='Empid' onBlur={formik.handleBlur} onChange={formik.handleChange} ></input>
            {formik.errors.Empid && formik.touched.Empid &&<div>{formik.errors.Empid}</div>}
            <br />
            <br />
            
            <label htmlFor="Role">Role</label><input ref={Roleref} type="text" name="Role" onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
            {formik.errors.Role && formik.touched.Role && <div>{formik.errors.Role}</div>}   
            <br />
            <br />  
            <button type='submit'>Submit</button> 

        </form>

      
    </div>
  )
}

export default Formv
