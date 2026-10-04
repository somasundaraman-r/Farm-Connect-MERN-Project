import React, { useEffect, useState } from 'react';
import { setLivestockList, updateLivestock } from '../redux/livestockSlice';
import { useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LivestockForm.css';
import API_BASE_URL from '../apiConfig';
import OwnerNavbar from './OwnerNavbar';

const apiUrl = API_BASE_URL;
const livestockUrl = `${apiUrl}/api/v1/livestock`;

function LivestockForm() {
    const [formData, setFormData] = useState({
        name: "",
        species: "",
        age: "",
        breed: "",
        healthCondition: "",
        location: "",
        vaccinationStatus: "",
        attachment: null
    });
    const [errors, setErrors] = useState({});
    const [originalAttachmentUrl, setOriginalAttachmentUrl] = useState(null);
    const { id } = useParams();
    const token = localStorage.getItem('token');
    const ownerId = JSON.parse(localStorage.getItem('user'))?.id || "";
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const validate = () => {
        let validation = {};
        if (!formData.name) validation.name = "Name is required";
        if (!formData.species) validation.species = "Species is required";
        if (!formData.age) validation.age = "Age is required";
        else if (isNaN(formData.age)) validation.age = "Age should be a number!";
        if (!formData.breed) validation.breed = "Breed is required";
        if (!formData.healthCondition) validation.healthCondition = "Health Condition is required";
        if (!formData.location) validation.location = "Location is required";
        if (!formData.vaccinationStatus) validation.vaccinationStatus = "Vaccination Status is required";
        if (!formData.attachment && !originalAttachmentUrl) validation.attachment = "Attachment is required";
        return validation;
    };

    const resetForm = () => {
        setFormData({
            name: "",
            species: "",
            age: "",
            breed: "",
            healthCondition: "",
            location: "",
            vaccinationStatus: "",
            attachment: null
        });
        setErrors({});
        setOriginalAttachmentUrl(null);
    };

    const handleChange = e => {
        const { name, value, files } = e.target;
        if (files && files[0]) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({
                    ...prev,
                    [name]: reader.result,
                }));
                setOriginalAttachmentUrl(null);
                setErrors(prev => ({ ...prev, [name]: "" }));
            };
            reader.readAsDataURL(file);
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value,
            }));
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validation = validate();
        setErrors(validation);
        if (Object.keys(validation).length > 0) return;

        let attachmentToSend = formData.attachment;

        if (id && !formData.attachment.startsWith("data:") && originalAttachmentUrl) {
            attachmentToSend = originalAttachmentUrl;
        }

        const dataToSubmit = {
            ...formData,
            userId: ownerId,
            attachment: attachmentToSend
        };

        try {
            if (id) {
                const response = await axios.put(`${livestockUrl}/updateLivestock/${id}`, dataToSubmit, {
                    headers: { authorization: `Bearer ${token}` }
                });
                if (response.status === 200) {
                    dispatch(updateLivestock({ ...response.data.livestock, _id: response.data.livestock._id }));
                    navigate(`/owner/viewlivestock`);
                } else {
                    navigate('/error');
                }
            } else {
                const response = await axios.post(`${livestockUrl}/addLivestock`, dataToSubmit, {
                    headers: { authorization: `Bearer ${token}` }
                });
                if (response.status === 200) {
                    const res = await axios.post(`${livestockUrl}/getLivestockByUserId/${ownerId}`, { searchValue: "" }, {
                        headers: { authorization: `Bearer ${token}` }
                    });
                    if (res.status === 200) {
                        dispatch(setLivestockList(res.data.data));
                        navigate(`/owner/viewlivestock`);
                    } else {
                        navigate('/error');
                    }
                } else {
                    navigate('/error');
                }
            }
            resetForm();
        } catch (error) {
            console.error("Submission error:", error.response ? error.response.data : error.message);
            navigate('/error');
        }
    };

    const getExistingData = async (id) => {
        try {
            const response = await axios.get(`${livestockUrl}/getLivestockById/${id}`, {
                headers: { authorization: `Bearer ${token}` }
            });
                const data = response.data;
                console.log(data);
                setFormData({
                    name: data.name,
                    species: data.species,
                    age: data.age,
                    breed: data.breed,
                    healthCondition: data.healthCondition,
                    location: data.location,
                    vaccinationStatus: data.vaccinationStatus,
                    attachment: data.attachment
                });
                setOriginalAttachmentUrl(data.attachment);
            
        } catch (error) {
            console.error("Error fetching existing data:", error);
            navigate('/error');
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            if (id) {
                await getExistingData(id);
            } else {
                resetForm();
            }
        };
        fetchData();
    }, [id]);

    return (
        <>
            <OwnerNavbar />
            <div className="livestock-form-page-unique">
                <div className="livestock-form-container-unique">
                    <h2 className="livestock-form-title-unique">{id ? "Edit" : "Add New"} Livestock</h2>
                    <form onSubmit={handleSubmit} className="livestock-form-unique">
                        {[
                            { label: "Name", name: "name" },
                            { label: "Species", name: "species" },
                            { label: "Age", name: "age", type: "number" },
                            { label: "Breed", name: "breed" },
                            { label: "Health Condition", name: "healthCondition" },
                            { label: "Location", name: "location" },
                            { label: "Vaccination Status", name: "vaccinationStatus" }
                        ].map(({ label, name, type = "text" }) => (
                            <div className="form-group-unique" key={name}>
                                <label htmlFor={name} className="form-label-unique">
                                    {label}<span className="required-star-unique">*</span>
                                </label>
                                <input
                                    type={type}
                                    id={name}
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    className="form-input-unique"
                                />
                                {errors[name] && <p className="error-message-unique">{errors[name]}</p>}
                            </div>
                        ))}

                        <div className="form-group-unique">
                            <label htmlFor="attachment" className="form-label-unique">
                                Attachment<span className="required-star-unique">*</span>
                            </label>
                            <input
                                type="file"
                                id="attachment"
                                name="attachment"
                                accept="image/*"
                                onChange={handleChange}
                                className="form-file-input-unique"
                            />
                            <span className="file-name-unique">
                                {formData.attachment
                                    ? (originalAttachmentUrl && !formData.attachment.startsWith("data:")
                                        ? originalAttachmentUrl.split('/').pop()
                                        : "File chosen")
                                    : "No file chosen"}
                            </span>
                            {errors.attachment && <p className="error-message-unique">{errors.attachment}</p>}
                        </div>

                        {(formData.attachment || originalAttachmentUrl) && (
                            <div className="image-preview-unique">
                                <img
                                    src={formData.attachment || originalAttachmentUrl}
                                    alt="Attachment Preview"
                                    className="preview-image-unique"
                                />
                            </div>
                        )}

                        <button type="submit" className="submit-button-unique">
                            {id ? "Update" : "Add"} Livestock
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default LivestockForm;