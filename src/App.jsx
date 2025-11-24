import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import Results from './components/Results'

const App = () => {

  const [details, setDetails] = useState([

  ])


  const [edit, setEdit] = useState(
    {
      detail: {},
      isEdit: false
    }
  )


  //add data

  const addData = (detail) => {

    setDetails([detail, ...details]);

  }

  // remove data

  const removeData = (id) => {

    setDetails(details.filter(detail => detail.id !== id))

  }

  // edit data

  const editData = (detail) => {
    setEdit(
      {
        detail: detail,
        isEdit: true,
      }
    )
  }

  // update data

  const updateData = (updatedData) => {

    setDetails(details.map(detail => detail.id === updatedData.id ? updatedData : detail))
    setEdit({
      detail: {},
      isEdit: false
    })
  }


  return (
    <div id="mainWrapper"
      className="min-h-screen w-full bg-slate-900 text-white flex flex-col items-center justify-start py-6 px-4 md:flex-col md:items-start md:justify-center md:gap-8">

      < Navbar />
      < Form addData={addData} edit={edit} updateData ={updateData} />
      < Results details={details} removeData={removeData} editData={editData} />


    </div >

  )
}

export default App
