import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setMyRequests } from '../redux/requestsSlice';
import { setFeed } from '../redux/feedSlice';
import { setLivestockList } from '../redux/livestockSlice';
import { useNavigate } from 'react-router-dom';
import './OwnerViewFeed.css';
import OwnerNavbar from './OwnerNavbar';
import API_BASE_URL from '../apiConfig';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '../Components/Loading';
 
const OwnerViewFeed = () => {
  const feeds = useSelector((state) => state.feed);
  const livestockList = useSelector((state) => state.livestocks);
 
  const [showModal, setShowModal] = useState(false);
  const [selectedFeed, setSelectedFeed] = useState(null);
  const [livestock, setLivestock] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
 
 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const apiUrl = API_BASE_URL;
 
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (feeds.length === 0) {
          console.log('Fetching feeds from API...');
          const feedResponse = await axios.get(`${apiUrl}/api/v1/feed/getAllFeeds`, {
            headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          dispatch(setFeed(feedResponse.data));
        } else {
          console.log('Feeds already in Redux state.');
        }
 
        if (livestockList.length === 0) {
          console.log('Fetching livestock from API...');
          const livestockResponse = await axios.get(`${apiUrl}/api/v1/livestock/getAllLivestock`, {
            headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          dispatch(setLivestockList(livestockResponse.data));
        } else {
          console.log('Livestock already in Redux state.');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
        console.log('Feed and Livestock fetch attempt completed.');
      }
    };
 
    fetchData();
  }, [dispatch, apiUrl, feeds.length, livestockList.length]);
 
  const handleRequestClick = (feed) => {
    setSelectedFeed(feed);
    setShowModal(true);
  };
 
  const handleConfirm = async () => {
    if (!selectedFeed || !livestock || !quantity) {
      alert('Please select livestock and enter a quantity.');
      return;
    }
 
    const newRequest = {
      feedId: selectedFeed._id,
      livestockId: livestock,
      userId: JSON.parse(localStorage.getItem('user')).id,
      quantity,
      status: 'Pending',
      requestDate: new Date().toISOString()
    };
 
    try {
      const userId = JSON.parse(localStorage.getItem('user'))?.id;
      await axios.post(`${apiUrl}/api/v1/request/addRequest`, newRequest, {
        headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const res=await axios.get(`${apiUrl}/api/v1/request/getRequestByUserId/${userId}`,{ headers: { authorization: `Bearer ${localStorage.getItem('token')}` }})
      dispatch(setMyRequests(res.data))
      toast.success("Request for feed successfull");
      setTimeout(() => {
        navigate('/owner/myrequest');
      }, 1500);
    } catch (err) {
      toast.error(err.message);
 
    } finally {
      setShowModal(false);
      setLivestock('');
      setQuantity('');
    }
  };
 
  const handleCancel = () => {
    setShowModal(false);
    setLivestock('');
    setQuantity('');
  };
 
  return (
    <>
      <OwnerNavbar />
      <div className="feeds-container">
        <h2>Available Feeds</h2>
 
        {loading ? (
          <Loading message={"Loading Feeds..."} />
        ) : (
          <>
            <table className="feeds-table">
              <thead>
                <tr>
                  <th>Site</th>
                  <th>Feed Name</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Unit</th>
                  <th>Price Per Unit</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {feeds.length===0 ? (<tr><td colSpan={7}><p className='feedMessage'>No feeds added by suppliers</p></td></tr>): feeds.map((feed, index) => (
                  <tr key={feed._id}>
                    <td>{index + 1}</td>
                    <td>{feed.feedName}</td>
                    <td>{feed.type}</td>
                    <td>{feed.description}</td>
                    <td>{feed.unit}</td>
                    <td>{feed.pricePerUnit?.$numberDecimal || "N/A"}</td>
                    <td>
                      <button className="request-btn" onClick={() => handleRequestClick(feed)}>Request</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
 
            {showModal && selectedFeed && (
              <div className="modal-overlay">
                <div className="modal">
                  <h3>Request Feed</h3>
                  <p><strong>Feed:</strong> {selectedFeed.feedName}</p>
                  <label>
                    Select Livestock:
                    <select value={livestock} onChange={(e) => setLivestock(e.target.value)}>
                      <option value="">--Select--</option>
                      {livestockList.map(l => (
                        <option key={l._id} value={l._id}>{l.name}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Quantity:
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                    />
                  </label>
                  <div className="modal-buttons">
                    <button className="confirm-btn" onClick={handleConfirm}>Confirm Request</button>
                    <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};
 
export default OwnerViewFeed;
 