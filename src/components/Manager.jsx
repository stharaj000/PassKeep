import React, { useDebugValue, useState, useEffect } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Button from './Button';
import { BsFillSaveFill } from "react-icons/bs";

const Manager = (props) => {

    const [url, seturl] = useState('')
    const [userName, setuserName] = useState('')
    const [pass, setpass] = useState('')

    const [showPass, setshowPass] = useState(false)

    const [showStarPass, setshowStarPass] = useState(null)


    const [savedEntities, setsavedEntities] = useState([])

    const newEntry = {

        url,
        userName,
        pass,
        uid: crypto.randomUUID()

    }



    const handleShowPass = () => {
        setshowPass(!showPass)
    }


    const handleUrlChange = (e) => {
        seturl(e.target.value)
    }

    const handleUserChange = (e) => {
        setuserName(e.target.value)
    }

    const handlePassChange = (e) => {
        setpass(e.target.value)
    }




    useEffect(() => {

        let passwords = localStorage.getItem('passwords');
        if (passwords) {
            setsavedEntities(JSON.parse(passwords));
        }


    }, [])



    // useEffect(() => {

    //     console.log(savedEntities)

    // }, [savedEntities])







    const onClickSave = (e) => {

        if (url === "" || userName === "" || pass === "") {
            alert("All field must be Filled!");
            return;

        }

        else {

            if (url.trim() !== '' && userName.trim() !== '') {
                const newEntry = { url, userName, pass, uid: crypto.randomUUID() }
                setsavedEntities([...savedEntities, newEntry]);

                localStorage.setItem("passwords", JSON.stringify([...savedEntities, newEntry]))

                seturl('');
                setuserName('');
                setpass('');
            }
        }

    }



    const onKeyDown = (e) => {

        if (e.key === "Enter") {
            e.preventDefault();

            onClickSave();
        }
    }


    const handleEdit = (uid) => {

        const entityToEdit = savedEntities.find((item => item.uid === uid));

        if (entityToEdit) {

            seturl(entityToEdit.url);
            setuserName(entityToEdit.userName);
            setpass(entityToEdit.pass);


            setsavedEntities(savedEntities.filter((item) => item.uid !== uid))

            localStorage.setItem("passwords", JSON.stringify(savedEntities.filter((item) => item.uid !== uid)))

        }

    }

    const handleDelete = (uid) => {

        console.log("delete", uid);

        setsavedEntities(savedEntities.filter((item) => item.uid !== uid))

        localStorage.setItem("passwords", JSON.stringify(savedEntities.filter((item) => item.uid !== uid)))


    }


    const handleShowStarPass = (uid) => {
        setshowStarPass(showStarPass === uid ? null : uid);
    }



    return (
        <div className={`absolute top-20 min-h-full w-full ${props.mode && 'bg-slate-950'} `}><div className={`absolute h-full w-full ${props.mode ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_ px)]' : 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)]'} [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]`}></div>

            <div className="container relative mx-auto py-10 flex flex-col gap-8 px-5 sm:px-0">

                <div className="title flex items-center flex-col gap-2">

                    <h1> <span className='text-4xl font-bold'><span className='text-[#16a34a]'>&lt;</span> <span className={`${props.mode && 'text-white'}`}>Pass</span><span className='text-[#16a34a]'>Keep/&gt;</span></span></h1>

                    <p className={`${props.mode && 'text-white'} opacity-70`}>Never Loose Track Of Your Password</p>

                </div>


                <div className="form">
                    <form action="/" className='flex flex-col gap-8 items-center'>
                        <input value={url} onKeyDown={onKeyDown} type="text" placeholder='Enter your Website URL' onChange={handleUrlChange}
                            className={`border w-full rounded-xl py-2 px-6 ${props.mode ? 'text-white placeholder:text-gray-500' : 'text-black'}`} />

                        <div className="usernamepassword flex w-full gap-4 sm:gap-12">
                            <input value={userName} onKeyDown={onKeyDown} onChange={handleUserChange} type="text" placeholder='Enter Username'
                                className={`border w-1/2 sm:w-2/2 rounded-xl py-2 px-6 ${props.mode ? 'text-white placeholder:text-gray-500' : 'text-black'}`} />

                            <div className={`password border w-1/2 rounded-xl flex justify-between items-center ${props.mode ? 'text-white placeholder:text-white' : 'text-black'}`}>
                                <input value={pass} onChange={handlePassChange} onKeyDown={onKeyDown} type={showPass ? 'text' : 'password'} placeholder='Enter Password'
                                    className={`w-full h-full px-4 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden ${props.mode ? 'text-white' : 'text-black'}`} />
                                <FaEye onClick={handleShowPass} className={`w-6 h-6 mr-2 ${showPass ? 'hidden' : 'block'}`} />
                                <FaEyeSlash onClick={handleShowPass} className={`w-6 h-6 mr-2 ${showPass ? 'block' : 'hidden'}`} />

                            </div>
                        </div>

                        <Button onClickSave={onClickSave} text="Save" icon={<lord-icon
                            src="https://cdn.lordicon.com/jectmwqf.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:white,secondary:#e88c30">

                        </lord-icon>} scale="110" />

                    </form>
                </div>


                <div className="passwordsCont">
                    <h1 className={`${props.mode && 'text-white'} font-bold text-2xl py-4`}>Your Passwords</h1>

                    <div className="passwords bg-[#1e9047] rounded-xl">
                        <table className='w-full'>
                            <thead>
                                <tr className='h-12 text-white'>
                                    <th className='w-1/3'>Site</th>
                                    <th>Username</th>
                                    <th>Password</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>


                                {savedEntities.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className={`text-center py-8 text-xl ${props.mode ? 'bg-slate-900 text-white' : 'bg-slate-200'}`}> No Password Saved Yet! </td>
                                    </tr>
                                ) :
                                    savedEntities.map((entry) => (
                                        <tr key={entry.uid} className={`transition-all text-center ${props.mode ? 'bg-slate-900 text-white' : 'bg-slate-200'} h-12`}>
                                            <td> <span className='max-w-38 mx-auto flex justify-center gap-2'>{entry.url}
                                                <lord-icon
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(entry.url)
                                                        alert("URL Copied!")
                                                    }

                                                    }
                                                    src="https://cdn.lordicon.com/hmpomorl.json"
                                                    trigger="hover"
                                                    colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}
                                                    className="min-w-6 min-h-6  max-w-6 max-h-6 hidden sm:block">
                                                </lord-icon>
                                            </span>
                                            </td>
                                            <td>
                                                <span className='overflow-clip flex justify-center gap-2'>{entry.userName}
                                                    <lord-icon
                                                        onClick={() => {
                                                            navigator.clipboard.writeText(entry.userName)
                                                            alert("Username Copied!")
                                                        }}
                                                        src="https://cdn.lordicon.com/hmpomorl.json"
                                                        trigger="hover"
                                                        colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}
                                                        className="w-6 h-6 hover:cursor-pointer hidden sm:block">
                                                    </lord-icon>
                                                </span>
                                            </td>
                                            <td className='h-full items-center text-center justify-center'>
                                                <div className='w-full flex items-center justify-center gap-2'>
                                                    <span className='gap-2 h-full items-center flex transition-all'> {showStarPass === entry.uid ? entry.pass : "*".repeat(entry.pass.length)}
                                                        <span className='flex items-center gap-2'>
                                                            <lord-icon
                                                                onClick={() => {
                                                                    handleShowStarPass(entry.uid);
                                                                }}
                                                                src="https://cdn.lordicon.com/wjyqkiew.json"
                                                                trigger="hover"
                                                                stroke="bold"
                                                                colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}
                                                                className="w-6 h-6 hover:cursor-pointer hidden sm:block">
                                                            </lord-icon>

                                                            <lord-icon
                                                                onClick={() => {
                                                                    navigator.clipboard.writeText(entry.pass)
                                                                    alert("Password Copied!")
                                                                }}

                                                                src="https://cdn.lordicon.com/hmpomorl.json"
                                                                trigger="hover"
                                                                colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}
                                                                className="w-6 h-6">
                                                            </lord-icon>
                                                        </span>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className='flex w-full h-12 gap-1 sm:gap-5 items-center justify-center'>
                                                <span onClick={() => handleEdit(entry.uid)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/exymduqj.json"
                                                        trigger="hover"
                                                        stroke="bold"
                                                        state="hover-line"
                                                        colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}>
                                                    </lord-icon>
                                                </span>
                                                <span onClick={() => handleDelete(entry.uid)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/jzinekkv.json"
                                                        trigger="hover"
                                                        stroke="bold"
                                                        colors={`${props.mode ? 'primary:#ffffff,secondary:#16a34a' : 'primary:#121331,secondary:#16a34a'}`}>
                                                    </lord-icon>
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                            </tbody>


                        </table>
                    </div>
                </div>

            </div>

        </div >
    )
}

export default Manager