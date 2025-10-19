import { useState } from 'react'
import AddExpenseModal from '../../components/expenses/AddExpenseModal'

export default function Dashboard() {
    const [expenseIsOpen, setExpenseIsOpen] = useState(false)

    function openExpenseModal() {
        setExpenseIsOpen(true)
    }


    return (
        <div>
            <div className="drawer-content flex flex-col justify-center lg:flex-row gap-10 lg:gap-20 items-center">
                <div className="w-60 text-center lg:text-left">
                    <h1 className="text-3xl">Dashboard</h1>
                    <p>Track your expense and manage your budget</p>
                </div>
                <button
                    className="btn btn-info rounded-md"
                    onClick={openExpenseModal} // Using the defined function or directly setting to true
                >
                    +Add Expense
                </button>
                {/* The correction is adding the onClose prop, 
                  which the AddExpenseModal component will use 
                  to call the closeExpenseModal function. 
                */}
                <AddExpenseModal
                    isOpen={expenseIsOpen}
                    onClose={() => setExpenseIsOpen(false)}
                />
            </div>
        </div>
    )
}