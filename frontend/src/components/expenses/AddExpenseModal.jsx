import { useState } from 'react'
import { mockCategories } from '../../data/mockExpenses'

export default function AddExpenseModal({ isOpen, onClose }) {
    const [formData, setFormData] = useState({
        amount: "",
        category: "",
        date: new Date().toISOString().split('T')[0],
        descrription: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })
    }

    if (!isOpen) {
        return null // Don't render anything if isOpen is false
    }
    return (

        <div className="bg-base-100 absolute top-20 w-[30rem] rounded-lg p-10">
            <div className="hero-content flex-col">
                <div className=" w-full text-center lg:text-left flex justify-between">
                    <h1 className="text-2xl font-bold w-fit text-center uppercase">Add Expense</h1>
                    <button class="btn btn-warning" onClick={onClose}>
                        Close
                    </button>
                </div>
                <form className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">Amount In Rs</label>
                            <input type="text" className="input" placeholder="Expense Amount" />
                            <label className="label">Category</label>
                            <select defaultValue="Pick a color" className="select">
                                <option disabled={true} selected>Select Category</option>
                                {mockCategories.map(category => (
                                    <option>{category}</option>
                                ))}
                                <option>Others</option>
                            </select>
                            <label className="label">Date</label>
                            <input type="date" className="input" />
                            <label className="label">Descriptiton</label>
                            <textarea className="textarea" placeholder="Bio"></textarea>
                        </fieldset>
                        <button type="submit" className="btn btn-outline">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}