import React from 'react'
import ListItems from './ListItems'

const Results = ({ details, removeData, editData }) => {
    return (
        <div
            id="outputSection"
            className="w-full md:w-full bg-slate-800 rounded-2xl p-2 mt-6 md:mt-0 border border-slate-700 shadow-xl text-md font-semibold"
        >
            <div className="w-full m-2 p-4 bg-slate-800 ">
                <ul>
                    {
                        details.map(detail => <ListItems key={detail.id} detail={detail} removeData={removeData} editData={editData} />)
                    }
                </ul>
            </div>

        </div>
    )
}

export default Results
