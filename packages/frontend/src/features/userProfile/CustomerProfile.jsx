import React, {useEffect, useState} from 'react';
import ProfileCard from '../../components/profileCard/ProfileCard.jsx';
import PersonalInfo from '../../components/personalInfo/PersonalInfo';
import Address from '../../components/address/Address.jsx';
import { getUserData } from '../../services/UsersService.js'
import {useParams} from "react-router-dom";

const CustomerProfile = () => {
    const [userData, setUserData] = useState({});
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    useEffect(() => {
        getUserData(id)
            .then(data => setUserData(data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Cargando perfil...</p>;
    if (!userData) return <p>No se encontró el usuario.</p>;

    return (
        <div className="container">
            <ProfileCard user={userData} />
            <PersonalInfo user={userData} />
            <Address direccion={userData.direccion} />
        </div>
    );
};

export default CustomerProfile;