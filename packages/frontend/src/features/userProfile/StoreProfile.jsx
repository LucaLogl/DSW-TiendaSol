import React, {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {getUserData} from "../../services/UsersService.js";
import Address from "../../components/address/Address.jsx";
import StoreInfoSection from "../../components/storeInfoSection/StoreInfoSection.jsx";
import StoreProfileCard from "../../components/storeProfile/StoreProfileCard.jsx";
import './UserProfile.css'

const StoreProfile = () => {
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
    console.log(userData);
    return (
        <div className="container">
            <StoreProfileCard user={userData} />
            <StoreInfoSection user={userData} />
            <Address direccion={userData.direccion} />
        </div>
    );
};

export default StoreProfile;