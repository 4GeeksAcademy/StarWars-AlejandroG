import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Home</span>
				</Link>
				<div className="ml-auto">
					<Link to="/Favorites">
						<button className="btn btn-warning">My favorites</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};