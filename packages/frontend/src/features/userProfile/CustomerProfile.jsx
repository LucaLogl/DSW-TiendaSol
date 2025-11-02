import React, { useState, useEffect} from 'react';
import ProfileCard from '../../components/profileCard/ProfileCard.jsx';
import PersonalInfo from '../../components/personalInfo/PersonalInfo';
import Address from '../../components/address/Address.jsx';
import {useParams} from "react-router-dom";
import {useAuth} from "../../contexts/AuthContext.jsx";
import StoreProfileCard from "../../components/storeProfile/StoreProfileCard.jsx";
import StoreInfoSection from "../../components/storeInfoSection/StoreInfoSection.jsx";
import {CircularProgress} from "@mui/material";
import {getUser} from "../../services/UsersService.js";

const CustomerProfile = () => {
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { id } = useParams();

    useEffect(() => {
        getUser(id)
            .then((data) => {
                setProfile(data);
                setLoading(false);
            })
            .catch((error) => {
                setLoading(false); // incluso si falla, hay que cortar el loading
            });
    }, [id]);


    if (loading) {
        return (
            <div className="spinner-container">
                <CircularProgress size={60} />
                <p>Cargando perfil...</p>
            </div>

        );
    }

    const tipoUser = profile?.tipo?.toLowerCase();
    if(tipoUser === "comprador"){
        return (
            <div className="container">
                <ProfileCard user={profile} />
                <PersonalInfo user={profile} />
                <Address direccion={profile.direccion} />
            </div>
        );
    }else if(tipoUser === "vendedor"){
        return (
            <div className="container">
                <StoreProfileCard user={profile} />
                <StoreInfoSection user={profile} />
                <Address direccion={profile.direccion} />
            </div>
        );
    } else return <p> Tipo de Usuario no reconocido </p>;
};

export default CustomerProfile;