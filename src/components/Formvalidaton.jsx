import React, { useState } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'

function FormValidation() {
    const [data, setData] = useState({
        username:"",
        mail:"",
        age:""
    })

    const schema = yup.object().shape({
        username: yup.string().required("you can not leave this empty"),
        mail:yup.string().email().required(),
        age:yup.number().positive().integer().required()
    })

    const formik = useFormik({
        initialValues:data,
        validationSchema:schema,
        onSubmit: (values) => {
            console.log(values);
            setData(values)
            
        }

    })

    console.log(formik);
    

  return (
    <div>FormValidation
        <form onSubmit={formik.handleSubmit} noValidate>
            <input type='text' name='username' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
            {formik.errors.username && formik.touched.username &&
            <div>{formik.errors.username}</div>}
            <input type='email' name='mail' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
            {formik.errors.mail && formik.touched.mail &&
            <div>{formik.errors.mail}</div>}
            <input type='number' name='age' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
            {formik.errors.age && formik.touched.age &&
            <div>{formik.errors.age}</div>}
            <button>submit</button>
        </form>
    </div>
  )
}

export default FormValidation