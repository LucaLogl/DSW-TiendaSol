import {Outlet} from 'react-router-dom';
import {useState} from "react";
import Navbar from '../components/commons/navbar/Navbar.jsx';
import Footer from '../components/commons/footer/Footer.jsx';

const Layout = () => {

    const [unreadCount, setUnreadCount] = useState(0);

    return (
        <>
            <Navbar unreadCount={unreadCount} setUnreadCount={setUnreadCount} />
            <Outlet context={{unreadCount, setUnreadCount}} />
            <Footer />
        </>
    );
}


export default Layout;