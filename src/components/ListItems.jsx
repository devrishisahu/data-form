import React from 'react'

const ListItems = ({ detail, removeData , editData}) => {
    return (
        <>
            <li className='border border-slate-400 p-3 rounded-xl mt-3 '><li className='text-xs text-stone-500 font-extrabold'># {detail.id} </li>
                <li>Name : {detail.name} </li>
                <li>Phone no. : {detail.Phone} </li>
                <li>Email-Address : {detail.EmailAddress} </li>
                <li>Applied for : {detail.Appliedfor} </li>
                <li>City : {detail.City}</li>
                <li>Degree : {detail.Degree}</li>
                <li>University : {detail.University} </li>
                <li className='mb-8'>Description : {detail.Description}</li>

                <div className="w-full flex justify-end gap-3 pr-5">
                    <button onClick={()=>editData(detail)} className='border px-3 py-0.5 rounded-2xl bg-yellow-600 hover:bg-yellow-700'>Edit</button>
                    <button onClick={()=>removeData(detail.id)} className='border px-3 py-0.5 rounded-2xl bg-red-500 hover:bg-red-700'>Delete</button>
                </div>

            </li>
        </>
    )
}

export default ListItems

