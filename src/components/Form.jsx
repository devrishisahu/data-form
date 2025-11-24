import React, { useState } from 'react'
import { useEffect } from 'react'
const Form = ({ addData, edit, updateData }) => {

    const [idKey, setIdKey] = useState(1)

    const keyIncrease = () => {
        setIdKey(idKey + 1)
    }

    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [emailAddress, setEmailAddress] = useState("")
    const [appliedfor, setAppliedfor] = useState("")
    const [city, setCity] = useState("")
    const [degree, setDegree] = useState("")
    const [university, setUniversity] = useState("")
    const [description, setDescription] = useState("")
    const [year, setYear] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!edit.isEdit) {
            keyIncrease()
            addData(
                {
                    id: idKey,
                    name: name,
                    Phone: phone,
                    EmailAddress: emailAddress,
                    Appliedfor: appliedfor,
                    City: city,
                    Degree: degree,
                    University: university,
                    Description: description
                }
            );

            setName("")
            setPhone("")
            setEmailAddress("")
            setAppliedfor("")
            setCity("")
            setYear("")
            setDegree("")
            setUniversity("")
            setDescription("")


        } else {

            updateData({
                id: edit.detail.id,
                name: name,
                Phone: phone,
                EmailAddress: emailAddress,
                Appliedfor: appliedfor,
                City: city,
                Degree: degree,
                University: university,
                Description: description,
                Year: year

            });

            setName("")
            setPhone("")
            setEmailAddress("")
            setAppliedfor("")
            setCity("")
            setYear("")
            setDegree("")
            setUniversity("")
            setDescription("")

        }
    }


    useEffect(() => {
        if (edit.isEdit) {
            setName(edit.detail.name || "");
            setPhone(edit.detail.Phone || "");
            setEmailAddress(edit.detail.EmailAddress || "");
            setAppliedfor(edit.detail.Appliedfor || "");
            setCity(edit.detail.City || "");
            setYear(edit.detail.Year || "");
            setDegree(edit.detail.Degree || "");
            setUniversity(edit.detail.University || "");
            setDescription(edit.detail.Description || "");
        }
    }, [edit]);



    return (
        <form onSubmit={handleSubmit}
            id="formContainer"
            className="w-full md:w-full bg-slate-800 rounded-2xl p-5 shadow-xl border border-slate-700"
        >

            {/* Position Field */}
            <div className="flex flex-col gap-2 mb-5">
                <label className="text-sm">Position applied for</label>
                <select value={appliedfor} required onChange={e => setAppliedfor(e.target.value)}
                    className="bg-slate-800 text-stone-300 px-3 py-2 rounded-lg border text-sm font-semibold  border-slate-600 outline-none" name="Role" id="Role">
                    <option selected value="">select your Job role</option>
                    <option value="Front-end Developer">Front-end Developer</option>
                    <option value="MERN Developer">MERN Developer</option>
                    <option value="Full Stack Developer">Full Stack Developer</option>
                    <option value="Backend Developer">Backend Developer</option>
                </select>
            </div>

            {/* ----- TOP FLEX: PERSONAL + EDUCATION (DESKTOP SIDE BY SIDE) ----- */}
            <div className="flex flex-col gap-6 md:flex-row">

                {/* ---------- PERSONAL INFO ---------- */}
                <div
                    id="personalInfoSection"
                    className="w-full bg-slate-700 p-4 rounded-xl border border-slate-600 flex flex-col gap-4"
                >
                    <div>
                        <label className=" text-sm">Full Name</label>
                        <input required onChange={e => setName(e.target.value)} value={name}
                            id="fullName"
                            className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600 w-full"
                        />
                    </div>

                    <div>
                        <label className="text-sm">Email Address</label>
                        <input required onChange={e => setEmailAddress(e.target.value)} value={emailAddress}
                            id="emailField"
                            className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600 w-full"
                        />
                    </div>

                    {/* Phone + Address */}
                    <div className="flex gap-3">
                        <div className="w-1/2">
                            <label className="text-sm">Phone Number</label>
                            <input required onChange={e => setPhone(e.target.value)} value={phone}
                                id="phoneField"
                                className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600 w-full"
                            />
                        </div>
                        <div className="w-1/2">
                            <label className="text-sm">Address / City</label>
                            <input onChange={e => setCity(e.target.value)} value={city}
                                id="addressField"
                                className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600 w-full"
                            />
                        </div>
                    </div>
                </div>

                {/* ---------- EDUCATION SECTION ---------- */}
                <div className="w-full">
                    <h2
                        id="educationHeader"
                        className="text-center text-lg font-semibold bg-slate-700 py-2 rounded-xl mb-3 border border-slate-600"
                    >
                        EDUCATION
                    </h2>

                    <div
                        id="educationBox"
                        className="bg-slate-700 p-4 rounded-xl border border-slate-600 flex flex-col gap-4"
                    >
                        <div className="flex gap-3">
                            <div className="w-1/2">
                                <label className="text-sm">Degree / Diploma</label>
                                <input required onChange={e => setDegree(e.target.value)} value={degree}
                                    id="degreeField"
                                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600"
                                />
                            </div>

                            <div className="w-1/2">
                                <label className="text-sm">Year Completed</label>
                                <input onChange={e => setYear(e.target.value)} value={year}
                                    id="yearCompletedField"
                                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm">University / Institution</label>
                            <input required onChange={e => setUniversity(e.target.value)} value={university}
                                id="universityField"
                                className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600"
                            />
                        </div>

                        <div>
                            <label className="text-sm">Tell us About Yourself ?</label>
                            <textarea onChange={e => setDescription(e.target.value)} value={description}
                                id="aboutYourselfField"
                                rows="4"
                                className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-600"
                            ></textarea>
                        </div>

                        {/* Submit Row */}
                        <div className="flex items-center justify-between mt-2">
                            <div
                                id="profileCircle"
                                className="h-12 w-12 rounded-full bg-slate-800 border border-slate-600"
                            ></div>

                            <button
                                id="submitButton"
                                className="bg-indigo-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-600 transition"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default Form
