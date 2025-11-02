import { Upload } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import './ProfileUpload.css';

const ProfileUpload = ({ imagenPerfil, setImagenPerfil }) => {
    const inputRef = useRef();
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (imagenPerfil) {
            const objectUrl = URL.createObjectURL(imagenPerfil);
            setPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setPreview(null);
        }
    }, [imagenPerfil]);

    const handleClick = () => inputRef.current.click();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 5 * 1024 * 1024) {
            setImagenPerfil(file);
        } else {
            alert('Archivo demasiado grande (máx 5MB)');
        }
    };

    return (
        <div className="profile-upload">
            <label className="form-label">Foto de Perfil</label>

            <div className="upload-area" onClick={handleClick}>
                {preview ? (
                    <img src={preview} alt="Preview" className="preview-img" />
                ) : (
                    <>
                        <Upload className="upload-icon" />
                        <p className="upload-title">Haz clic para seleccionar tu foto</p>
                        <p className="upload-info">JPG, PNG • Máx. 5MB</p>
                    </>
                )}
                <input
                    type="file"
                    accept="image/*"
                    ref={inputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};

export default ProfileUpload;
