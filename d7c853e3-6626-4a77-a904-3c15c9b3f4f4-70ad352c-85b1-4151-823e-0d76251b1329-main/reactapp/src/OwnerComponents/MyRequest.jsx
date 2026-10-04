import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setMyRequests, deleteMyRequest } from '../redux/requestsSlice';
import API_BASE_URL from '../apiConfig';
import Loading from '../Components/Loading';
import OwnerNavbar from './OwnerNavbar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './MyRequest.css'; // Import the CSS file
 
function MyRequest() {
  const reduxMyRequests = useSelector((state) => state.myRequests);
 
  const dispatch = useDispatch();
 
  const [search, setSearch] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  const apiUrl = API_BASE_URL;
 
  useEffect(() => {
    const fetchRequests = async () => {
      setError(null);
      if (reduxMyRequests.length > 0) {
        setLoading(false);
        return;
      }
 
      setLoading(true);
      try {
        const userId = JSON.parse(localStorage.getItem('user'))?.id;
        if (!userId) throw new Error("User ID not found in local storage.");
 
        const response = await axios.get(`${apiUrl}/api/v1/request/getRequestByUserId/${userId}`, {
          headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        dispatch(setMyRequests(response.data));
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
 
    fetchRequests();
  }, [dispatch, apiUrl, reduxMyRequests.length]);
 
  const filteredRequests = reduxMyRequests.filter(r =>
    typeof r.feedId?.feedName === 'string' &&
    r.feedId.feedName.toLowerCase().includes(search.toLowerCase())
  );
 
  const handleDelete = async (id) => {
    setError(null);
    try {
      await axios.delete(`${apiUrl}/api/v1/request/deleteRequest/${id}`, {
        headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      dispatch(deleteMyRequest(id));
    } catch (err) {
      toast.error(err.message)
    } finally {
      setConfirmDeleteId(null);
    }
  };
 
  return (
    <>
      <OwnerNavbar />
      <div className="my-request-page">
        <h2 className="my-request-title">My Requests</h2>
 
        {loading ? (
          <Loading message={"Loading Requests..."} />
        ) : error ? (
          <div className="my-request-error">{error}</div>
        ) : (
          <>
            <input
              type="text"
              placeholder="Search by Feed Name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="my-request-search"
            />
 
            <table className="my-request-table">
              <thead>
                <tr className="table-header-row">
                  <th>SNo</th>
                  <th>Feed Name</th>
                  <th>Livestock</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Request Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((req, idx) => (
                  <tr key={idx} className="table-body-row">
                    <td>{idx + 1}</td>
                    <td>{req.feedId?.feedName || 'N/A'}</td>
                    <td>{req.livestockId?.name || 'N/A'}</td>
                    <td>{req.quantity}</td>
                    <td>{req.status}</td>
                    <td>{new Date(req.requestDate).toLocaleDateString()}</td>
                    <td>
                      {req.status === 'Pending' && (
                        <button
                          className="delete-button"
                          onClick={() => setConfirmDeleteId(req._id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredRequests.length === 0 && (
                  <tr>
                    <td colSpan={7}>No requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </>
        )}
 
        {confirmDeleteId && (
          <div className="delete-confirm-modal">
            <p>Are you sure you want to delete this request?</p>
            <button
              className="confirm-delete-button"
              onClick={() => handleDelete(confirmDeleteId)}
            >
              Yes, Delete
            </button>
            <button
              className="cancel-delete-button"
              onClick={() => setConfirmDeleteId(null)}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </>
  );
}
 
export default MyRequest;
 