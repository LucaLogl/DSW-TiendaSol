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
    const { user } = useAuth();
    const { id } = useParams();
    
    const tipoUser = user?.tipo?.toLowerCase();
    if(tipoUser === "comprador"){
        return (
            <div className="container">
                <ProfileCard user={user} />
                <PersonalInfo user={user} />
                <Address direccion={user.direccion} />
            </div>
        );
    }else if(tipoUser === "vendedor"){
        return (
            <div className="container">
                <StoreProfileCard user={user} />
                <StoreInfoSection user={user} />
                <Address direccion={user.direccion} />
            </div>
        );
    } else return <p> Tipo de Usuario no reconocido </p>;
};

export default CustomerProfile;