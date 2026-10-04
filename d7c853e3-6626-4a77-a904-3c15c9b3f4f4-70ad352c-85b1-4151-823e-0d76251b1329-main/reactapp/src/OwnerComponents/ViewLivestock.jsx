import React, { useEffect, useState } from 'react'
import { deleteLivestock, setLivestockList } from '../redux/livestockSlice';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import OwnerNavbar from './OwnerNavbar';
import Loading from '../Components/Loading';
import AttachmentModal from './AttachmentModal';
import API_BASE_URL from '../apiConfig';
import './ViewLivestock.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
 
const apiUrl=API_BASE_URL;
const livestockUrl = `${apiUrl}/api/v1/livestock`;
 
function ViewLivestock() {
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [attachmentUrl, setAttachmentUrl] = useState("");
 
    const ownerId=JSON.parse(localStorage.getItem('user'))?.id || "";
 
    const token = localStorage.getItem("token");
    const livestock = useSelector(state => state.livestocks).filter(livestock=>livestock.userId===ownerId || livestock.id===ownerId);
    const navigate = useNavigate();
    const dispatch = useDispatch();
 
    const fetchLiveStock = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${livestockUrl}/getLivestockByUserId/${ownerId}`, {searchValue:filters},{
                headers: { authorization: `Bearer ${token}` }
            })
            if (response.status === 200) {
                dispatch(setLivestockList(response.data.data))
            }
 
        } catch (error) {
            navigate('/error');
        }
        finally {
            setIsLoading(false);
        }
    }
 
    useEffect(() => {
        if (livestock.length === 0) {
            fetchLiveStock();
        } else {
            const newTotalPages = Math.ceil(livestock.length / itemPerPage);
            if (currentPage > newTotalPages) {
                setCurrentPage(newTotalPages || 1);
            }
            setIsLoading(false);
        }
    }, [dispatch, livestock.length]);
   
 
 
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${livestockUrl}/deleteLivestock/${id}`, {
                headers: {
                    authorization: `Bearer ${token}`
                }
            })
                dispatch(deleteLivestock(id));
            
        } catch (error) {
            toast.error(error.message)
        }
    }
 
    const handleEdit = async (id) => {
        navigate(`/owner/livestockform/${id}`);
    }
 
 
 
    const showAttachment = (id) => {
        const selectedItem = livestock.find(item => item._id === id);
        if (selectedItem && selectedItem.attachment) {
            setAttachmentUrl(selectedItem.attachment);
            setShowModal(true);
        }
    };
 
 
    const itemPerPage = 3;
    const lastIndex = itemPerPage * currentPage;
    const firstIndex = lastIndex - itemPerPage;
    const totalPages = Math.ceil(livestock.length / itemPerPage);
 
    const filteredData = livestock.filter(lives => lives.name.toLowerCase().includes(filters.toLowerCase()));
 
    const showData = filteredData.slice(firstIndex, lastIndex);
 
 
    return (
        <>
            <OwnerNavbar />
            <h2 className="livestocks-title">Livestocks</h2>
            <section className="livestock-search-section">
                <input type="text" className="livestock-search-input" placeholder='Search by Name...' value={filters} onChange={(e) => setFilters(e.target.value)} />
            </section>
            {isLoading ? <Loading message={"Loading Livestocks..."} /> : (
                <>
                    <section className="livestock-table-section">
                        <table className="livestock-table">
                            <thead>
                                <tr>
                                    <th>S.No.</th>
                                    <th>Name</th>
                                    <th>Species</th>
                                    <th>Age</th>
                                    <th>Breed</th>
                                    <th>Health Condition</th>
                                    <th>Location</th>
                                    <th>Vaccination Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {showData.length===0 && (
                                    <tr>
                                        <td style={{textAlign:'center'}} colSpan={8}>Livestock not added yet!</td>
                                    </tr>
                                )}
                                {showData.map((item, index) => (
                                    <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.species}</td>
                                        <td>{item.age}</td>
                                        <td>{item.breed}</td>
                                        <td>{item.healthCondition}</td>
                                        <td>{item.location}</td>
                                        <td>{item.vaccinationStatus}</td>
                                        <td className="livestock-actions">
                                            <button className="livestock-edit-button" onClick={() => handleEdit(item._id)}>Edit</button>
                                            <button className="livestock-delete-button" onClick={() => handleDelete(item._id)}>Delete</button>
                                            <button className="livestock-view-attachment-button" onClick={() => showAttachment(item._id)}>View Attachment</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                    {totalPages > 1 && (<>
                        <section className="livestock-pagination-section">
                            <button className="livestock-pagination-button" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>
                            <p className="livestock-pagination-text">Page {currentPage} of {totalPages}</p>
                            <button className="livestock-pagination-button" disabled={currentPage >= totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
                        </section>
                    </>)}
                </>
            )
            }
            {showModal && (
                <AttachmentModal imageUrl={attachmentUrl} onClose={() => setShowModal(false)} />
            )}
        </>
    )
}
export default ViewLivestock
 
 