
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';

ModuleRegistry.registerModules([AllCommunityModule]);

function Library() {

    const [getall, setgetall] = useState([]); 

    const [col] = useState([
        { field: "id", headerName: "ID" },
        { field: "title", headerName: "Book Title" },
        { field: "author", headerName: "Author" },
        { field: "genre", headerName: "Genre" },
        { field: "isBorrowed", headerName: "Borrowed" },
        { field: "createdAt", headerName: "Created At" },
        { field: "updatedAt", headerName: "Updated At" },
        {headerName:"Action",
            cellRenderer:(params)=>{
                return<button onClick={()=> handleDelete(params.data.id)}>Delete</button>
            }
        }
    ]);
     function handleDelete(id){
        console.log(id);
        axios.post(`http://92.205.60.92:8008/library/delete/${id}`)
        .then(res => {
            console.log(res);
            handlegetall()
                })
    }

     function handlegetall() {
        axios.get("http://92.205.60.92:8008/library/getall")
            .then(res => {
                setgetall(res.data.data);
            })
            .catch(err => {
                console.log(err);
            });       
    }

    useEffect(() => {
        handlegetall();
    }, []);

    return (
        <div style={{ height: "500px", width: "100%" }}>
                      <AgGridReact
                rowData={getall}
                columnDefs={col}
                pagination={true}
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 15, 25, 55]}
                defaultColDef={{
                    flex: 1,
                    filter: true,
                    sortable: true
                }}
            />

        </div>
    );
}


export default Library;
