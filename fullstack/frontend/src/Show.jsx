

import  { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import axios from 'axios';

export default function Show() {
    const [users, setUsers] = useState([]);

    const fetch=async()=>{
        const res =await axios.get('http://localhost:3001/show');
        console.log(res.data)
        setUsers(res.data);
    }

    useEffect(() => {
        fetch();
    }, []);

    const handelClick=(rowData)=>{
        console.log(rowData)
    }

    const SRnotemplate=(rowData,options)=>options.rowIndex + 1;
    const Actiontemplate=(rowData,options)=>{
        return(
            <button onClick={()=>handelClick(rowData)}>Delete</button>
        )
    }

    return (
        <div className="card">
            <DataTable value={users} tableStyle={{ minWidth: '50rem' }}>
                <Column body={SRnotemplate} header="SR No."></Column>
                <Column field="username" header="Name"></Column>
                <Column field="email" header="Email"></Column>
                <Column field="password" header="Password"></Column>
                <Column body={Actiontemplate} header="Action"></Column>
            </DataTable>
        </div>
    );
}
        
