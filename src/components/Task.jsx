
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';

ModuleRegistry.registerModules([AllCommunityModule]);

function Task() {
    const [getall, setgetall] = useState([]);
    const [details, seDetails] = useState({
        name:"",
        rollno:"",
        
    })
    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        seDetails({
            ...details,
            [name]: type === "checkbox" ? checked : value
        });
    }
    function handleSubmit(e) {
        e.preventDefault();
        console.log(details);
        axios.post("http://92.205.60.92:8007/api/create",details)
        .then(res => {
            console.log(res.data);
            handleGetall()
            seDetails({
                name:"",
                rollno:""
            })
        })

    }

    const [col] = useState([
        { field: "id", headerName: "ID", flex: 1 },
        { field: "name", headerName: "Student Name", flex: 2 },
        { field: "rollno", headerName: "Roll Number", flex: 1 },
        { field: "year", headerName: "Year", flex: 1 },
        { field: "department", headerName: "Department", flex: 1 },
        { field: "gender", headerName: "Gender", flex: 1 },
        {headerName:"Action",
            cellRenderer: (params) => {
                // console.log(params);
                
               return <button onClick={() => handleDelete(params.data.id)}>Delete</button>
            }
        }
    ]);



    function handleDelete(id){
        console.log(id);
        axios.post(`http://92.205.60.92:8007/api/delete/${id}`)
        .then(res => {
            console.log(res);
            handleGetall()
            
        })
        

    }
    function handleGetall(){
        axios.get("http://92.205.60.92:8007/api/getall")
            .then(res => {
                setgetall(res.data.data);
            })
            .catch(error => {
                console.log("API Error:", error);
            });

    }

    useEffect(() => {
        handleGetall()
        
    }, []);

    function handleEdit(params){
        console.log(params);
        axios.post(`http://92.205.60.92:8007/api/update/${params.data.id}`, params.data)
        .then(res => {
            console.log(res.data);
            
        })
        

    }

    return (
        <div style={{ height: "500px", width: "100%" }}>
            <form onSubmit={handleSubmit}>
                <input type='text' name='name' onChange={handleChange} value={details.name}></input>
                <input type='text' name='rollno' onChange={handleChange} value={details.rollno}>
                </input>
                <select name='year' onChange={handleChange} value={details.year}>
                    <option>first</option>
                    <option>second</option>
                    <option>third</option>
                     <option>final</option>
                </select>

                 <select name='department' onChange={handleChange} value={details.department}>
                    <option>ECE</option>
                    <option>CSE</option>
                    <option>IT</option>
                    <option>Mech</option>
                    <option>Civil</option>

                </select>

                <input type='radio' name='gender' onChange={handleChange} value="male"></input>
                <label>Male</label>
                <input type='radio' name='gender' onChange={handleChange} value="female"></input>
                <label>Female</label>
                <input type='radio' name='gender' onChange={handleChange} value="others"></input>
                <label>Others</label>

               
                <button>Submit</button>

            </form>

            <AgGridReact
                rowData={getall}
                columnDefs={col}
                pagination={true}
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 15, 25, 55]}
                defaultColDef={{
                    flex: 1,
                    filter: true,
                    sortable: true,
                    editable:true
                }}
            onCellValueChanged={handleEdit}

            />
        </div>
    );
}

export default Task;
