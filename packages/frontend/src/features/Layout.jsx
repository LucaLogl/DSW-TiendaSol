import {Outlet} from 'react-router-dom';
import Navbar from '../components/navbar/Navbar.jsx';

const Layout = () => {
    return (
        <>
            <Navbar></Navbar>
            <Outlet />
        </>
    );
}

export default Layout;