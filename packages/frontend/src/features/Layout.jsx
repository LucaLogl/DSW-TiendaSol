import {Outlet} from 'react-router-dom';
import Navbar from '../components/navbar/Navbar.jsx';
import Footer from '../components/footer/Footer.jsx';

const Layout = () => {
    return (
        <>
            <Navbar></Navbar>
            <Outlet />
            <Footer />
        </>
    );
}


export default Layout;