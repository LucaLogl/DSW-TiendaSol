import logo from '../../assets/logo-color.png';

const Navbar = () => {
    return (
        <header className="navbar-background">
            <nav className="navbar-container">
                <div className="navbar-left">
                    <img src={logo}
                         alt="Logo TiendaSol"
                    />
                    <button className="name-brand">TiendaSol</button>
                </div>

                <div className="navbar-center"></div>

                <div className="navbar-right"></div>

            </nav>
        </header>
    );
};

export default Navbar;