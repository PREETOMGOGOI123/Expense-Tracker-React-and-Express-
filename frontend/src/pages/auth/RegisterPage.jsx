import { Link } from 'react-router-dom'

export default function LoginPage() {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold w-90 text-center uppercase">Register</h1>
                    <p className="py-6 text-center">
                        Enter your login details
                    </p>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input type="email" className="input" placeholder="Name" />
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="Password" />
                            <label className="label">Confirm Password</label>
                            <input type="password" className="input" placeholder="Confirm Password" />
                            <div><Link className="link link-hover" to="/login">Already have a password? Login here</Link></div>
                            <button className="btn btn-neutral mt-4">Register</button>
                        </fieldset>
                    </div>
                </div>
            </div>
        </div>
    )
}